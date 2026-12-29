import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-calculator',
  styleUrl: './calculator.scss',
  templateUrl: './calculator.html',
})
export class Calculator {
  num1: number | null = 0;
  num2: number | null = 0;
  res: number | null = null;
  errorMsg: string | null = null;

  calc(val: string) {
    // Reset previous error before running the new operation
    this.errorMsg = null;

    // Ensure both inputs contain valid numbers
    if (
      this.num1 === null ||
      this.num2 === null ||
      isNaN(this.num1) ||
      isNaN(this.num2)
    ) {
      this.res = null;
      this.errorMsg = 'Please enter valid values for both numbers.';
      return;
    }

    // Perform the selected arithmetic operation
    if (val === 'add') {
      this.res = this.num1 + this.num2;
    } else if (val === 'sub') {
      this.res = this.num1 - this.num2;
    } else if (val === 'mul') {
      this.res = this.num1 * this.num2;
    } else if (val === 'div') {
      // Prevent division by zero
      if (this.num2 === 0) {
        this.res = null;
        this.errorMsg = 'Cannot divide by zero';
        return;
      }
      this.res = this.num1 / this.num2;
    }
  }
}
