import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
import { hashPassword } from '../utils/password';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-my-profile',
  styleUrl: './my-profile.scss',
  templateUrl: './my-profile.html',
})
export class MyProfile implements OnInit {
  currentUserId: number | null = null;
  isAdmin = false;
  isSubmitting = false;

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
    email: new FormControl('', [Validators.required, Validators.email]),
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
    private titleService: Title,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('My Profile');

    const currentUser = this.auth.getCurrentUser();
    if (!currentUser || currentUser.id === undefined) {
      this.auth.logout();
      this.router.navigate(['/login']);
      return;
    }

    this.currentUserId = currentUser.id;
    this.isAdmin = this.auth.isAdmin();

    this.users.getUserById(this.currentUserId).subscribe({
      next: (data: user) => {
        this.profileForm.patchValue({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
        });
        this.cdr.detectChanges();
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

    this.isSubmitting = true;
    try {
      const list = await firstValueFrom(this.users.getuserlist());
      const duplicateEmail = list.some(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.id !== this.currentUserId
      );

      if (duplicateEmail) {
        this.toastr.error('Email already exists!', 'Duplicate Email');
        return;
      }

      const hashedPassword = await hashPassword(password);
      const updatedUser = await firstValueFrom(
        this.users.updateUser(this.currentUserId, {
          firstName,
          lastName,
          email,
          password: hashedPassword,
        })
      );

      this.auth.setCurrentUser(updatedUser);
      this.profileForm.controls.password.reset('');
      this.profileForm.markAsPristine();
      this.toastr.success('Profile updated successfully!', 'Success');
    } catch {
      this.toastr.error('Failed to update profile', 'Error');
    } finally {
      this.isSubmitting = false;
      this.cdr.detectChanges();
    }
  }

  logout(): void {
    this.auth.logout();
    this.toastr.info('Logged out successfully', 'Logout');
    this.router.navigate(['/login']);
  }
}
