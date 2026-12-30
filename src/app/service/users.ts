import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { user } from '../interface/user';

@Service()
export class Users {
  url = 'http://localhost:3000/users';
  private http = inject(HttpClient);

  getuserlist(): Observable<user[]> {
    return this.http.get<user[]>(this.url);
  }

  getUserById(id: number | string): Observable<user> {
    return this.http.get<user>(`${this.url}/${id}`);
  }

  saveuser(userdata: user): Observable<user> {
    return this.http.post<user>(this.url, userdata);
  }

  updateUser(id: number | string, userdata: Partial<user>): Observable<user> {
    return this.http.patch<user>(`${this.url}/${id}`, userdata);
  }

  deleteUser(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
