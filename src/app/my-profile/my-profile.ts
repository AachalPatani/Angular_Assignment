import { Component, OnInit, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom } from 'rxjs';
import { user } from '../interface/user';
import { Auth } from '../service/auth';
import { Users } from '../service/users';
import { decryptPassword, encryptPassword } from '../utils/password';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-my-profile',
  styleUrl: './my-profile.scss',
  templateUrl: './my-profile.html',
})
export class MyProfile implements OnInit {
  // Keep ID as string so both numeric ("14") and alphanumeric ("vLf5wT2WDzs") JSON Server IDs work.
  currentUserId: string | null = null;
  isAdmin = signal(false);
  isSubmitting = signal(false);
  showPassword = signal(false);

  profileForm = new FormGroup({
    firstName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(15),
      Validators.pattern(/^[A-Za-z]+$/),
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(15),
      Validators.pattern(/^[A-Za-z]+$/),
    ]),
    // Pattern requires a full domain with extension (e.g. .com), since Validators.email alone allows "a@gmail".
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
      Validators.maxLength(16),
    ]),
  });

  constructor(
    private auth: Auth,
    private users: Users,
    private router: Router,
    private toastr: ToastrService,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('My Profile');

    // Guard against missing/invalid session data before fetching profile.
    const currentUser = this.auth.getCurrentUser();
    if (!currentUser || currentUser.id === undefined) {
      this.auth.logout();
      this.router.navigate(['/login']);
      return;
    }

    this.currentUserId = String(currentUser.id);
    this.isAdmin.set(this.auth.isAdmin());

    // Fetch latest profile details and decrypt the stored AES password to pre-fill the form.
    this.users.getUserById(this.currentUserId).subscribe({
      next: (data: user) => {
        this.profileForm.patchValue({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: decryptPassword(data.password),
        });
      },
      error: () => {
        this.toastr.error('Failed to load profile details', 'Error');
      },
    });
  }

  async saveProfile(): Promise<void> {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.toastr.error('Please enter valid details', 'Validation Error');
      return;
    }

    if (this.currentUserId === null) {
      return;
    }

    const firstName = (this.profileForm.value.firstName ?? '').trim();
    const lastName = (this.profileForm.value.lastName ?? '').trim();
    const email = (this.profileForm.value.email ?? '').trim();
    const password = this.profileForm.value.password ?? '';

    this.isSubmitting.set(true);
    try {
      const list = await firstValueFrom(this.users.getuserlist());
      // Ensure email is unique across other users (compare as strings so "14" and 14 match).
      const duplicateEmail = list.some(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          String(u.id) !== String(this.currentUserId)
      );

      if (duplicateEmail) {
        this.toastr.error('Email already exists!', 'Duplicate Email');
        return;
      }

      // Encrypt the password with AES before saving it to db.json.
      const encryptedPassword = encryptPassword(password);
      const updatedUser = await firstValueFrom(
        this.users.updateUser(this.currentUserId, {
          firstName,
          lastName,
          email,
          password: encryptedPassword,
        })
      );

      // Keep localStorage session in sync with the updated name/email.
      this.auth.setCurrentUser(updatedUser);
      this.toastr.success('Profile updated successfully!', 'Success');
    } catch {
      this.toastr.error('Failed to update profile', 'Error');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((visible) => !visible);
  }

  logout(): void {
    this.auth.logout();
    this.toastr.info('Logged out successfully', 'Logout');
    this.router.navigate(['/login']);
  }
}
