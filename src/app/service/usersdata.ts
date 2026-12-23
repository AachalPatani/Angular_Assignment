import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Usersdata {
  constructor(private http: HttpClient) {}

  getusersdata() {
    const url = 'https://jsonplaceholder.typicode.com/users';
    return this.http.get(url);
  }
}
