import { Component, OnInit, computed, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { USER_ROLE, user } from '../interface/user';
import { Auth } from '../service/auth';
import { Users } from '../service/users';
import { encryptPassword } from '../utils/password';

function passwordMatch(form: AbstractControl) {
  const password = form.get('password')?.value;
  const confirmPassword = form.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-add-user',
  styleUrl: './add-user.scss',
  templateUrl: './add-user.html',
})
export class AddUser implements OnInit {
  // Keep ID as string so both numeric ("14") and alphanumeric ("vLf5wT2WDzs") JSON Server IDs work.
  userId = signal<string | null>(null);
  isEditMode = computed(() => this.userId() !== null);

  userForm = new FormGroup(
    {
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
      confirmPassword: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(16),
      ]),
    },
    { validators: passwordMatch }
  );

  constructor(
    private toastr: ToastrService,
    private titleService: Title,
    private users: Users,
    private auth: Auth,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    //Reads :id from the URL (null on /add-user, "4" on /edit-user/4).
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.userId.set(id);
      this.titleService.setTitle('Edit User');

      //clearValidators() removes the required/min/max rules on password & confirmPassword and removes passwordMatch from the form group.
      this.userForm.controls.password.clearValidators();
      this.userForm.controls.confirmPassword.clearValidators();
      this.userForm.controls.password.updateValueAndValidity();
      this.userForm.controls.confirmPassword.updateValueAndValidity();
      this.userForm.clearValidators();
      this.userForm.updateValueAndValidity();

      this.users.getUserById(id).subscribe({
        next: (data: user) => {
          this.userForm.patchValue({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
          });
        },
        error: () => {
          this.toastr.error('Failed to load user details', 'Error');
          this.router.navigate(['/manage-users']);
        },
      });
    } else {
      this.titleService.setTitle('Add User');
    }
  }

  submitForm(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.toastr.error('Please enter valid details', 'Validation Error');
      return;
    }

    const firstName = (this.userForm.value.firstName ?? '').trim();
    const lastName = (this.userForm.value.lastName ?? '').trim();
    const email = (this.userForm.value.email ?? '').trim();
    const password = this.userForm.value.password ?? '';
    // Encrypt password only when creating a new user (edit mode leaves password unchanged).
    const encryptedPassword = this.isEditMode() ? '' : encryptPassword(password);

    this.users.getuserlist().subscribe({
      next: (list: user[]) => {
        for (let u of list) {
          // Compare as strings so "14" and 14 match, and ignore the current user's own email when editing.
          if (
            u.email.toLowerCase() === email.toLowerCase() &&
            String(u.id) !== String(this.userId())
          ) {
            this.toastr.error('Email already exists!', 'Duplicate Email');
            return;
          }
        }

        const currentUserId = this.userId();
        if (this.isEditMode() && currentUserId !== null) {
          this.users
            .updateUser(currentUserId, { firstName, lastName, email })
            .subscribe({
              next: (updatedUser: user) => {
                // Keep localStorage in sync if the admin edited their own account.
                if (String(this.auth.getCurrentUser()?.id) === String(currentUserId)) {
                  this.auth.setCurrentUser(updatedUser);
                }
                this.toastr.success('User updated successfully!', 'Success');
                this.router.navigate(['/manage-users']);
              },
              error: () => {
                this.toastr.error('Failed to update user', 'Error');
              },
            });
        } else {
          // Generate next sequential numeric ID (skips non-numeric IDs like "vLf5wT2WDzs").
          const maxId = list.reduce((max, u) => {
            const num = Number(u.id);
            return Number.isFinite(num) && num > max ? num : max;
          }, 0);

          const userdata: user = {
            id: String(maxId + 1),
            firstName,
            lastName,
            email,
            password: encryptedPassword,
            role: USER_ROLE.USER, // New users added from Manage Users default to regular User (2).
            createdAt: new Date(),
          };

          this.users.saveuser(userdata).subscribe({
            next: () => {
              this.toastr.success('User added successfully!', 'Success');
              this.router.navigate(['/manage-users']);
            },
            error: () => {
              this.toastr.error('Failed to save user', 'Error');
            },
          });
        }
      },
      error: () => {
        this.toastr.error('Failed to check existing emails', 'Error');
      },
    });
  }
}
