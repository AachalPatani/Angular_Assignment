import { Component } from '@angular/core';
import { Usersdata } from '../service/usersdata';

@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.scss',
  templateUrl: './users.html',
})
export class Users {
  constructor(private userdata: Usersdata){

  }
  ngOnInit(){
    this.userdata.getusersdata().subscribe(data:any)=>{
      console.log(data);
    }
  }
}
