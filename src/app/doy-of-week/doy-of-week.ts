import { Component } from '@angular/core';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';

@Component({
  imports: [NgSwitch, NgSwitchDefault, NgSwitchCase],
  selector: 'app-doy-of-week',
  styleUrl: './doy-of-week.scss',
  templateUrl: './doy-of-week.html',
})
export class DoyOfWeek {
  selectedDay: number | null = null;

  get isValidDay(): boolean {
    return (
      this.selectedDay !== null &&
      Number.isInteger(this.selectedDay) &&
      this.selectedDay >= 1 &&
      this.selectedDay <= 7
    );
  }

  onBlur(value: string) {
    this.selectedDay = value.trim() === '' ? null : Number(value);
  }
}
