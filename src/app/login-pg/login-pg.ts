import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login-pg',
  styleUrl: './login-pg.scss',
  templateUrl: './login-pg.html',
})
export class LoginPg {
  // Template-driven form model properties
  email = '';
  password = '';
  // Tracks submission state and success alert visibility
  submitted = false;
  loginSuccess = false;

  // Validate form on submit and show success message only when valid
  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.invalid) {
      this.loginSuccess = false;
      return;
    }

    this.loginSuccess = true;
  }
}
