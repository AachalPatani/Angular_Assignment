import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  imports: [NgFor],
  selector: 'app-month-list',
  styleUrl: './month-list.scss',
  templateUrl: './month-list.html',
})
export class MonthList {
  months: string[] = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
}
