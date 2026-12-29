import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

// Service responsible for fetching users from the external API
@Injectable({
  providedIn: 'root',
})
export class Usersdata {
  constructor(private http: HttpClient) {}

  // Send GET request to retrieve the list of users
  getusersdata() {
    const url = 'https://jsonplaceholder.typicode.com/users';
    return this.http.get(url);
  }
}
