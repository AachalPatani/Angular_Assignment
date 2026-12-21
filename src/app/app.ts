import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Name } from './name/name';
import { Calculator } from './calculator/calculator';
import { Agecalculator } from './agecalculator/agecalculator';

@Component({
  imports: [RouterOutlet, Name,Calculator,Agecalculator],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

}
