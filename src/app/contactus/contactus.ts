import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-contactus',
  styleUrl: './contactus.scss',
  templateUrl: './contactus.html',
})
export class Contactus {
  // Reactive (model-driven) form with validation rules
  contactForm = new FormGroup({

    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    query: new FormControl('', [
      Validators.required,
      Validators.minLength(10)
    ])

  });

  // Handle form submission when all fields pass validation
  submitForm() {
    if (this.contactForm.valid) {
      console.log('Contact Form Data:', this.contactForm.value);
      alert('Your query has been submitted successfully!');
      this.contactForm.reset();
    }
  }

  // Easy access to form controls
  get f() {
    return this.contactForm.controls;
  }
}

