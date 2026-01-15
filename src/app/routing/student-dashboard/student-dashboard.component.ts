import { Component, Input, OnInit } from '@angular/core';
import { studentdata } from 'src/app/const/student';
import { Istudent } from 'src/app/model/student';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

studentarr : Istudent[] = studentdata

  constructor() { }

  ngOnInit(): void {
  }

}
