import { Component, Input, OnInit } from '@angular/core';
import { IUser } from 'src/app/model/users';

@Component({
  selector: 'app-users-card',
  templateUrl: './users-card.component.html',
  styleUrls: ['./users-card.component.scss']
})
export class UsersCardComponent implements OnInit {

  @Input() userobj ! : IUser 

  constructor() { }

  ngOnInit(): void {
  }

}
