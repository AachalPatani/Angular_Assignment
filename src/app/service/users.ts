import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { Observable } from 'rxjs';
import { user } from '../interface/user';

@Service()
export class Users {
  url = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  getuserlist(): Observable<user[]> {
    return this.http.get<user[]>(this.url);
  }

  saveuser(userdata: user): Observable<user> {
    return this.http.post<user>(this.url, userdata);
  }
}
