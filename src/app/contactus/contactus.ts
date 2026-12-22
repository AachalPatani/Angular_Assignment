import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-contactus',
  styleUrl: './contactus.scss',
  templateUrl: './contactus.html',
})
export class Contactus {
  name = '';
  email = '';
  query = '';
  isConfirmed = true;
  submitted = false;
  contactSuccess = false;

  onSubmit(form: NgForm) {
    this.submitted = true;

    if (form.invalid) {
      this.contactSuccess = false;
      return;
    }

    this.contactSuccess = true;
  }
}
