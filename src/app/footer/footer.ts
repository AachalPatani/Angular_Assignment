import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Footer component displaying app branding and copyright information
@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {}
