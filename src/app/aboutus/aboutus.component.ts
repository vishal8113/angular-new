import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserServiceService } from '../user-service.service';

@Component({
  selector: 'app-aboutus',
  imports: [CommonModule],
  templateUrl: './aboutus.component.html',
  styleUrl: './aboutus.component.css'
})
export class AboutusComponent {

  users: any;
  msg: string = '';

  //constructor(private myteamservice:TeamService){
  constructor(private myusersservice: UserServiceService) {
    //  alert("Constructor");
  }
  /*.subscribe() is a method on the Observable type. 
  The Observable type is a utility that asynchronously or 
  synchronously streams data to a variety of components */
  ngOnInit() {
    this.msg = this.myusersservice.helloService();
    this.myusersservice.getUsers().subscribe(response => {
      this.users = response;
    });
  }
}