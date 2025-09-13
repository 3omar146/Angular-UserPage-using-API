import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UsersService } from '../../Services/users-service';

@Component({
  selector: 'app-people',
  standalone: true,
  imports: [RouterModule],   // ✅ routerLink, routerOutlet etc.
  templateUrl: './people.html',
  styleUrls: ['./people.css']  // ✅ must be plural
})
export class People {
  private users : any;

  constructor(private usersService : UsersService){

  }

  ngOnInit(){
    this.usersService.getUsers().subscribe(next=>{console.log(next);
    ;this.users = next.users;},
    error => {console.log(error);
  });
  }

public getProfiles(){
  return this.users;
}
}
