import { Component, Input, OnInit } from '@angular/core';
import { Istudent } from 'src/app/model/student';

@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.scss']
})
export class StudentCardComponent implements OnInit {

@Input() studentobj ! : Istudent

  constructor() { }

  ngOnInit(): void {
  }

}
