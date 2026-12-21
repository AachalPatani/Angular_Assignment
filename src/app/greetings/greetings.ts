import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-greetings',
  styleUrl: './greetings.scss',
  templateUrl: './greetings.html',
})
export class Greetings {
  hour: number | null = null;
  submittedHour: number | null = null;

  onSubmit() {
    this.submittedHour = this.hour;
  }
}
