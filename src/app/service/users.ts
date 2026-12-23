import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { Observable } from 'rxjs';
import { user } from '../interface/user';

@Service()
export class Users {
    const url="http://localhost:3000/users";
    constructor(private http:HttpClient){
    }
        getuserlist()
        {
            return this.http.get(url)
        }
    
        saveuser(userdata):Observable<user>{
            return this.http.post<user>(this.url,userdata);
        }
}
