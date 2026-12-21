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

  onSubmit() {
    this.submittedAge = this.age;
  }
}
