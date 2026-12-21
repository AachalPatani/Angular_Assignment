import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { Contactus } from './contactus/contactus';
import { LoginPg } from './login-pg/login-pg';

@Component({
  imports: [RouterOutlet,Header,Footer,Home,Contactus,LoginPg],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('assignment1');
}
