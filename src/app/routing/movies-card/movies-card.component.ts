import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Imovie } from 'src/app/model/movies';

@Component({
  selector: 'app-movies-card',
  templateUrl: './movies-card.component.html',
  styleUrls: ['./movies-card.component.scss']
})
export class MoviesCardComponent implements OnInit {

  @Output() emitRemove: EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEdit: EventEmitter<Imovie> = new EventEmitter<Imovie>()

  @Input() movieobj !: Imovie

  constructor() { }

  ngOnInit(): void {
  }

  onRemove(movieId: string) {
    this.emitRemove.emit(movieId)
  }
  onEdit(movieobj: Imovie) {
    this.emitEdit.emit(movieobj)
  }
}
