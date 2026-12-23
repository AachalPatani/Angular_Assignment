import { Service } from '@angular/core';

@Service()
export class Usersdata {
    constructor(private http:HttpClient){
        getusersdata(){
            const url =" http://jsonplaceholder.typicode.com/users";
            return this.http.get(url)
        }
    }
}
