import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-register-pg',
  styleUrl: './register-pg.scss',
  templateUrl: './register-pg.html',
})
export class RegisterPg {
  // Template-driven form model properties
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';
  // Tracks submission state and success alert visibility
  submitted = false;
  registerSuccess = false;

  // Returns true once user types a confirm password that does not match password
  get passwordsMismatch(): boolean {
    return this.confirmPassword !== '' && this.password !== this.confirmPassword;
  }

  // Validate both form rules and password match before showing success message
  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.invalid || this.password !== this.confirmPassword) {
      this.registerSuccess = false;
      return;
    }

    this.registerSuccess = true;
  }
}
