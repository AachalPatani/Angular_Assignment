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
import { hashPassword } from '../utils/password';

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
  userId = signal<number | null>(null);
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
    private users: Users,
    private auth: Auth,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    //Reads :id from the URL (null on /add-user, "4" on /edit-user/4).
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      const numericId = Number(id);
      this.userId.set(numericId);
      this.titleService.setTitle('Edit User');

      //clearValidators() removes the required/min/max rules on password & confirmPassword and removes passwordMatch from the form group.
      this.userForm.controls.password.clearValidators();
      this.userForm.controls.confirmPassword.clearValidators();
      this.userForm.controls.password.updateValueAndValidity();
      this.userForm.controls.confirmPassword.updateValueAndValidity();
      this.userForm.clearValidators();
      this.userForm.updateValueAndValidity();

      this.users.getUserById(numericId).subscribe({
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

  async submitForm(): Promise<void> {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.toastr.error('Please enter valid details', 'Validation Error');
      return;
    }

    const firstName = (this.userForm.value.firstName ?? '').trim();
    const lastName = (this.userForm.value.lastName ?? '').trim();
    const email = (this.userForm.value.email ?? '').trim();
    const password = this.userForm.value.password ?? '';
    // Hash password only when creating a new user (edit mode leaves password unchanged).
    const hashedPassword = this.isEditMode() ? '' : await hashPassword(password);

    this.users.getuserlist().subscribe({
      next: (list: user[]) => {
        for (let u of list) {
          if (
            u.email.toLowerCase() === email.toLowerCase() &&
            u.id !== this.userId()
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
                if (this.auth.getCurrentUser()?.id === currentUserId) {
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
          const userdata: user = {
            firstName,
            lastName,
            email,
            password: hashedPassword,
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
