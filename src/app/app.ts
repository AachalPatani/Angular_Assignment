import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Name } from './name/name';
import { Calculator } from './calculator/calculator';
import { Agecalculator } from './agecalculator/agecalculator';
import { Greetings } from './greetings/greetings';

@Component({
  imports: [RouterOutlet, Name,Calculator,Agecalculator,Greetings],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

}
