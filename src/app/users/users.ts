import { Component, OnInit, signal } from '@angular/core';
import { Usersdata } from '../service/usersdata';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.scss',
  templateUrl: './users.html',
})
export class Users implements OnInit {
  // Signal holds API data so Angular automatically updates the view in zoneless mode
  datas = signal<any[] | null>(null);

  constructor(private userdata: Usersdata) {}

  // Load users automatically when the component initializes
  ngOnInit() {
    this.getdata();
  }

  // Subscribe to the service API call and store the response in the signal
  getdata() {
    this.userdata.getusersdata().subscribe((data: any) => {
      this.datas.set(data);
    });
  }
}
