import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Name } from './name/name';
import { Calculator } from './calculator/calculator';

@Component({
  imports: [RouterOutlet, Name,Calculator],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

}
