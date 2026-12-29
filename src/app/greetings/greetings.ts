import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-greetings',
  styleUrl: './greetings.scss',
  templateUrl: './greetings.html',
})
export class Greetings {
  timeInput: string = '';
  submittedHour: number | null = null;
  submittedTime: string | null = null;
  errorMsg: string | null = null;

  onSubmit() {
    // Remove leading and trailing spaces
    const trimmed = this.timeInput.trim();

    // Reject empty input
    if (!trimmed) {
      this.submittedHour = null;
      this.submittedTime = null;
      this.errorMsg = 'Please enter a time (e.g. 5:30 or 10).';
      return;
    }

    // Accepts hour (0-23) or time (H:MM / HH:MM from 0:00 to 23:59)
    // Hours: 0-19 ([01]?\d) or 20-23 (2[0-3]); optional minutes :00-:59 (:[0-5]\d)?
    const timePattern = /^([01]?\d|2[0-3])(:[0-5]\d)?$/;
    if (!timePattern.test(trimmed)) {
      this.submittedHour = null;
      this.submittedTime = null;
      this.errorMsg = 'Invalid time. Enter hour (0–23) or format HH:MM (e.g. 5:30, 5:45, 18:15).';
      return;
    }

    // Valid input: keep the full time string for display and extract the hour for greeting logic
    this.errorMsg = null;
    this.submittedTime = trimmed;
    this.submittedHour = Number(trimmed.split(':')[0]);
  }
}
