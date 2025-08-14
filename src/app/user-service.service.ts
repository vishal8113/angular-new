import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  private url = 'https://reqres.in/api/users';
  private url1='https://jsonplaceholder.org/users';

  constructor(private httpClient: HttpClient) { }

  helloService() {
    return "Hello from Angular Services"
  }

  getUsers(){
    return this.httpClient.get(this.url1)
  }
}
