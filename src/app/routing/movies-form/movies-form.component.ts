import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Imovie } from 'src/app/model/movies';

@Component({
  selector: 'app-movies-form',
  templateUrl: './movies-form.component.html',
  styleUrls: ['./movies-form.component.scss']
})
export class MoviesFormComponent implements OnInit, OnChanges {

  isInEditMode: boolean = false
  @Input() edit!: Imovie
  @Output() emitAdd: EventEmitter<Imovie> = new EventEmitter<Imovie>()
  @Output() emitUpdate: EventEmitter<Imovie> = new EventEmitter<Imovie>()
  @ViewChild('moviesForm') moviesForm!: NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onAdd() {
    if (this.moviesForm.valid) {
      let createObj: Imovie = {
        ...this.moviesForm.value,
        movieId: Date.now().toString()
      }
      this.emitAdd.emit(createObj)
      this.moviesForm.reset()
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['edit']['currentValue']) {
      this.moviesForm.form.patchValue(changes['edit']['currentValue'])
      this.isInEditMode = true
    }
  }
  onUpdate() {
    if (this.moviesForm.valid) {
      let createObj: Imovie = {
        ...this.moviesForm.value,
        movieId: this.edit.movieId
      }
      this.emitUpdate.emit(createObj)
      this.isInEditMode = false
      this.moviesForm.reset()
    }
  }

}
