import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { usersdata } from 'src/app/const/users';
import { IUser } from 'src/app/model/users';


@Component({
  selector: 'app-users-dashboard',
  templateUrl: './users-dashboard.component.html',
  styleUrls: ['./users-dashboard.component.scss'],
})
export class UsersDashboardComponent implements OnInit {
  constructor() {}

   usersarr  : IUser[] = usersdata

  ngOnInit(): void {}
}
