import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-contactus',
  styleUrl: './contactus.scss',
  templateUrl: './contactus.html',
})
export class Contactus {
  // Template-driven form model properties
  name = '';
  email = '';
  query = '';
  isConfirmed = true;
  // Tracks submission state and success alert visibility
  submitted = false;
  contactSuccess = false;

  // Validate form on submit and show success message only when valid
  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.invalid) {
      this.contactSuccess = false;
      return;
    }

    this.contactSuccess = true;
  }
}
