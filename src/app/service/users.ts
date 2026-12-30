import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { user } from '../interface/user';

// Service handling CRUD HTTP requests to the JSON Server users endpoint
@Service()
export class Users {
  url = 'http://localhost:3000/users';
  private http = inject(HttpClient);

  // Fetch all users
  getuserlist(): Observable<user[]> {
    return this.http.get<user[]>(this.url);
  }

  // Fetch a single user by id (used to prefill the Edit User form)
  getUserById(id: number | string): Observable<user> {
    return this.http.get<user>(`${this.url}/${id}`);
  }

  // Create a new user record
  saveuser(userdata: user): Observable<user> {
    return this.http.post<user>(this.url, userdata);
  }

  // Partially update an existing user record by id
  updateUser(id: number | string, userdata: Partial<user>): Observable<user> {
    return this.http.patch<user>(`${this.url}/${id}`, userdata);
  }

  // Delete a user record by id
  deleteUser(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
