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
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';
  submitted = false;
  registerSuccess = false;

  get passwordsMismatch(): boolean {
    return this.confirmPassword !== '' && this.password !== this.confirmPassword;
  }

  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.invalid || this.password !== this.confirmPassword) {
      this.registerSuccess = false;
      return;
    }

    this.registerSuccess = true;
  }
}
