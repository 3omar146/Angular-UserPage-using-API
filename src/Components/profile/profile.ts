
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { People } from '../people/people';
import { UsersService } from '../../Services/users-service';

@Component({
  selector: 'app-profile',
  imports: [RouterModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']   // ✅ must be plural
})
export class Profile implements OnInit {
  public item: any;

  constructor(private route: ActivatedRoute, private usersService : UsersService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.usersService.getUser(id).subscribe(data=>{this.item = data});  
      console.log('Loaded user:', this.item);
    }
  }
}
