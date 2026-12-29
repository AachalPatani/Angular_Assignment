import { Component, OnInit } from '@angular/core';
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
import { user } from '../interface/user';
import { Users } from '../service/users';

// Group-level validator ensuring password and confirmPassword match
function passwordMatch(form: AbstractControl) {
  const password = form.get('password')?.value;
  const confirmPassword = form.get('confirmPassword')?.value;

  // Skip mismatch check until both fields have values (required handles empty fields)
  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
}

// Single component shared between Add User (/add-user) and Edit User (/edit-user/:id)
@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-add-user',
  styleUrl: './add-user.scss',
  templateUrl: './add-user.html',
})
export class AddUser implements OnInit {
  userId: number | null = null;
  isEditMode = false;

  // Reactive form with field-level validators and cross-field password match check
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
      email: new FormControl('', [Validators.required, Validators.email]),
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
    private usersService: Users,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Reads :id from the URL (null on /add-user, "4" on /edit-user/4)
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.userId = Number(id);
      this.titleService.setTitle('Edit User');

      // In Edit mode, password fields are hidden, so remove their validators and group validator
      this.userForm.controls.password.clearValidators();
      this.userForm.controls.confirmPassword.clearValidators();
      this.userForm.controls.password.updateValueAndValidity();
      this.userForm.controls.confirmPassword.updateValueAndValidity();
      this.userForm.clearValidators();
      this.userForm.updateValueAndValidity();

      // Fetch existing user data and prefill the form fields
      this.usersService.getUserById(this.userId).subscribe({
        next: (data: user) => {
          this.userForm.patchValue({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
          });
        },
        error: () => {
          this.toastr.error('Failed to load user details', 'Error');
          this.router.navigate(['/']);
        },
      });
    } else {
      this.titleService.setTitle('Add User');
    }
  }

  submitForm(): void {
    // Mark all fields touched so validation errors become visible
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.toastr.error('Please enter valid details', 'Validation Error');
      return;
    }

    const firstName = (this.userForm.value.firstName ?? '').trim();
    const lastName = (this.userForm.value.lastName ?? '').trim();
    const email = (this.userForm.value.email ?? '').trim();
    const password = this.userForm.value.password ?? '';

    // Check existing users to prevent duplicate email addresses
    this.usersService.getuserlist().subscribe({
      next: (list: user[]) => {
        for (let u of list) {
          // Ignore the current user's own email when editing
          if (
            u.email.toLowerCase() === email.toLowerCase() &&
            u.id !== this.userId
          ) {
            this.toastr.error('Email already exists!', 'Duplicate Email');
            return;
          }
        }

        if (this.isEditMode && this.userId !== null) {
          // Update existing user via PATCH (keeps existing password unchanged)
          this.usersService
            .updateUser(this.userId, { firstName, lastName, email })
            .subscribe({
              next: () => {
                this.toastr.success('User updated successfully!', 'Success');
                this.router.navigate(['/']);
              },
              error: () => {
                this.toastr.error('Failed to update user', 'Error');
              },
            });
        } else {
          // Create new user via POST
          const userdata: user = {
            firstName,
            lastName,
            email,
            password,
            createdAt: new Date(),
          };

          this.usersService.saveuser(userdata).subscribe({
            next: () => {
              this.toastr.success('User added successfully!', 'Success');
              this.router.navigate(['/']);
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
