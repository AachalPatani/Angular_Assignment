import { Component } from '@angular/core';
import { Name } from './name/name';
import { Calculator } from './calculator/calculator';
import { Agecalculator } from './agecalculator/agecalculator';
import { Greetings } from './greetings/greetings';
import { DoyOfWeek } from './doy-of-week/doy-of-week';
import { MonthList } from './month-list/month-list';
import { MeterConverter } from './meter-converter/meter-converter';

@Component({
  imports: [Name, Calculator, Agecalculator, Greetings, DoyOfWeek, MonthList, MeterConverter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
