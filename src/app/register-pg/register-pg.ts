import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-register-pg',
  styleUrl: './register-pg.scss',
  templateUrl: './register-pg.html',
})
export class RegisterPg {
  // Reactive (model-driven) form with field rules and group-level password match validator
  registerForm = new FormGroup({

    firstName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(15),
      Validators.pattern('^[a-zA-Z]+$')
    ]),

    lastName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(15),
      Validators.pattern('^[a-zA-Z]+$')
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  }, {
    validators: this.passwordMatchValidator
  });


  // Custom validator to check password matching

  passwordMatchValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const password = control.get('password')?.value;

    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }


  // Shortcut to access form controls

  get f() {
    return this.registerForm.controls;
  }


  // Submit form

  submitForm() {

    if (this.registerForm.valid) {

      console.log('Registration Details:', this.registerForm.value);

      alert('Registration Successful!');

      this.registerForm.reset();

    }

  }
}
