import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Fallback component rendered for unknown/unmatched routes (**)
@Component({
  imports: [RouterLink],
  selector: 'app-pagenotfound',
  styleUrl: './pagenotfound.scss',
  templateUrl: './pagenotfound.html',
})
export class Pagenotfound {}
