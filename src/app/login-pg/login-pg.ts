import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-login-pg',
  styleUrl: './login-pg.scss',
  templateUrl: './login-pg.html',
})
export class LoginPg {
  // Reactive (model-driven) form requiring a valid email and password
  loginForm = new FormGroup({

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required
    ])

  });

  // Shortcut to access form controls
  get f() {
    return this.loginForm.controls;
  }

  // Handle login submission when form is valid
  submitForm() {

    if (this.loginForm.valid) {

      console.log('Login Details:', this.loginForm.value);

      alert('Login Successful!');

      this.loginForm.reset();

    }
}
}
