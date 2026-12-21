import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-doy-of-week',
  styleUrl: './doy-of-week.scss',
  templateUrl: './doy-of-week.html',
})
export class DoyOfWeek {
  day: number | null = null;
  selectedDay: number | null = null;

  onBlur() {
    this.selectedDay = this.day;
  }
}
