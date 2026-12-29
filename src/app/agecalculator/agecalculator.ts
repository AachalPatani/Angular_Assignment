import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-agecalculator',
  styleUrl: './agecalculator.scss',
  templateUrl: './agecalculator.html',
})
export class Agecalculator {
  age: number | null = null;
  submittedAge: number | null = null;
  errorMsg: string | null = null;

  onSubmit() {
    // Check that an age value was entered
    if (this.age === null || isNaN(this.age)) {
      this.submittedAge = null;
      this.errorMsg = 'Please enter your age.';
      return;
    }

    // Age must be a whole number between 0 and 120
    if (!Number.isInteger(this.age) || this.age < 0 || this.age > 120) {
      this.submittedAge = null;
      this.errorMsg = 'Please enter a valid whole number age (0–120).';
      return;
    }

    // Valid input: clear error and show eligibility message
    this.errorMsg = null;
    this.submittedAge = this.age;
  }
}
