import { Component } from '@angular/core';
import { Usersdata } from '../service/usersdata';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.scss',
  templateUrl: './users.html',
})
export class Users {
  datas: any[] | null = null;

  constructor(private userdata: Usersdata) {}

  getdata() {
    this.userdata.getusersdata().subscribe((data: any) => {
      console.log(data);
      this.datas = data;
    });
  }
}
