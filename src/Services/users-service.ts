import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  constructor(private http : HttpClient){}
  public getUsers() : Observable<any>{
    return this.http.get<any>('https://dummyjson.com/users');
  }

  public getUser(id : string) : Observable<any>
  {
    return this.http.get<any>(`https://dummyjson.com/users/${id}`);
  }
  
}
