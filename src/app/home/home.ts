import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Home page component displaying the banner image and welcome message
@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
