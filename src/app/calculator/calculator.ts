import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-calculator',
  styleUrl: './calculator.scss',
  templateUrl: './calculator.html',
})
export class Calculator {
  num1: number = 0;
  num2: number = 0;
  res: number | null = null;

  calc(val: string) {
    if (val === 'add') {
      this.res = this.num1 + this.num2;
    } else if (val === 'sub') {
      this.res = this.num1 - this.num2;
    } else if (val === 'mul') {
      this.res = this.num1 * this.num2;
    } else if (val === 'div') {
      this.res = this.num1 / this.num2;
    }
  }
}
