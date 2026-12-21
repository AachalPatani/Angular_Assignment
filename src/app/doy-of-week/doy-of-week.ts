import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-doy-of-week',
  styleUrl: './doy-of-week.scss',
  templateUrl: './doy-of-week.html',
})
export class DoyOfWeek {
  selectedDay: number | null = null;

  onBlur(value: string) {
    this.selectedDay = value.trim() === '' ? null : Number(value);
  }
}
