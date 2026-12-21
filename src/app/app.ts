import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Name } from './name/name';
import { Calculator } from './calculator/calculator';
import { Agecalculator } from './agecalculator/agecalculator';
import { Greetings } from './greetings/greetings';
import { DoyOfWeek } from './doy-of-week/doy-of-week';
import { MonthList } from './month-list/month-list';
import { MeterConverter } from './meter-converter/meter-converter';

@Component({
  imports: [RouterOutlet, Name,Calculator,Agecalculator,Greetings,DoyOfWeek,MonthList,MeterConverter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

}
