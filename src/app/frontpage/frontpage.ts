import { Component } from '@angular/core';
import { user } from '../interface/user';
import { Users } from '../service/users';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-frontpage',
  styleUrl: './frontpage.scss',
  templateUrl: './frontpage.html',
})
export class Frontpage {
   ngOnInit(): void {
    this.showall();
  }

  data: user[] = [];
  private users: Users = new Users;
    showall() {
      this.users.getuserlist().subscribe({
        next: (data: user[]) => {
          this.data = data;
        },
        
      });
    }
}
