import { Component, OnInit } from '@angular/core';
import { moviesdata } from 'src/app/const/movies';
import { Imovie } from 'src/app/model/movies';

@Component({
  selector: 'app-movies-dashboard',
  templateUrl: './movies-dashboard.component.html',
  styleUrls: ['./movies-dashboard.component.scss']
})
export class MoviesDashboardComponent implements OnInit {

 moviesarr : Imovie[] = moviesdata

  constructor() { }

  ngOnInit(): void {
  }

}
