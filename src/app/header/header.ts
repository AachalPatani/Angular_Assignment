import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';

@Component({
  imports: [RouterLink, RouterLinkActive, NgbCollapse],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  // Controls the collapsed state of the responsive mobile navbar menu
  isMenuCollapsed = true;
}
