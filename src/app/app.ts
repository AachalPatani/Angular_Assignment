import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';

// Root component that defines the main page layout (header, routed view, and footer)
@Component({
  // Import standalone components and RouterOutlet used in app.html
  imports: [RouterOutlet, Header, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  // Application title stored as a reactive signal
  protected readonly title = signal('assignment1');
}
