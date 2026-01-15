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

 editId!:Imovie
  constructor() { }

  ngOnInit(): void {
  }

  onAdd(movie:Imovie){
    this.moviesarr.unshift(movie)
  }
  onRemove(movieId:string){
    let value=this.moviesarr.findIndex(m=>m.movieId===movieId)
    if (value>-1) {
      this.moviesarr.splice(value,1)
    }
  }
  onEdit(movie:Imovie){
    this.editId=movie
  }
  onUpdate(movie:Imovie){
    let getIndex=this.moviesarr.findIndex(m=>m.movieId===movie.movieId)
    this.moviesarr[getIndex]=movie
  }
}
