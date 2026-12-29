import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Root component hosting the RouterOutlet
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  // Application title stored as a reactive signal
  protected readonly title = signal('assignment1');
}
