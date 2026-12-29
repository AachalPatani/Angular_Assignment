import { Component, OnInit, signal } from '@angular/core';
import { Usersdata } from '../service/usersdata';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.scss',
  templateUrl: './users.html',
})
export class Users implements OnInit {
  datas = signal<any[] | null>(null);

  constructor(private userdata: Usersdata) {}

  ngOnInit() {
    this.getdata();
  }

  getdata() {
    this.userdata.getusersdata().subscribe((data: any) => {
      this.datas.set(data);
    });
  }
}
