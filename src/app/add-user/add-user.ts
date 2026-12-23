import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ToastrService } from 'ngx-toastr';
import { user } from '../interface/user';
import { Users } from '../service/users';

function passwordMatch(form: AbstractControl) {
  const password = form.get('password')?.value;
  const confirmPassword = form.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-user',
  styleUrl: './add-user.scss',
  templateUrl: './add-user.html',
})
export class AddUser  {
  data:user|null=null;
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
    private users: Users
  ) {}

  ngOnInit(): void {
    this.showall()
  }

  showall()
  {
    this.users.getuserlist().subscribe((data:user)=>{
      this.data=data;
    })
  }

  submitForm(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.toastr.error('Please enter valid details', 'Validation Error');
      return;
    }

    const userdata: user = {
      firstName: this.userForm.value.firstName ?? '',
      lastName: this.userForm.value.lastName ?? '',
      email: this.userForm.value.email ?? '',
      password: this.userForm.value.password ?? '',
      createdAt: new Date(),
    };

    this.users.saveuser(userdata).subscribe({
      next: (data: user) => {
        showall();
        console.log(data);
        this.toastr.success('Registration successful!', 'Success');
      },
      error: () => {
        this.toastr.error('Failed to save user', 'Error');
      },
    });
  }
}
