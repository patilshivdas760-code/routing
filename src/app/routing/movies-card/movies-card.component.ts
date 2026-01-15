import { Component, Input, OnInit } from '@angular/core';
import { Imovie } from 'src/app/model/movies';

@Component({
  selector: 'app-movies-card',
  templateUrl: './movies-card.component.html',
  styleUrls: ['./movies-card.component.scss']
})
export class MoviesCardComponent implements OnInit {

 @Input() movieobj ! : Imovie

  constructor() { }

  ngOnInit(): void {
  }

}
