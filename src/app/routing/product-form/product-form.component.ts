import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IPro } from 'src/app/model/product';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit, OnChanges {

  isInEditMode: boolean = false
  @Input() edit!: IPro
  @Output() emitAdd: EventEmitter<IPro> = new EventEmitter<IPro>()
  @Output() emitUpdate: EventEmitter<IPro> = new EventEmitter<IPro>()

  @ViewChild('productForm') productForm!: NgForm
  constructor() { }

  ngOnInit(): void {
  }
  onAdd() {
    if (this.productForm.valid) {
      let createObj: IPro = {
        ...this.productForm.value,
        productId: Date.now().toString()
      }
      this.emitAdd.emit(createObj)
      this.productForm.reset()
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['edit']['currentValue']) {
      this.productForm.form.patchValue(changes['edit']['currentValue'])
      this.isInEditMode = true
    }
  }
  onUpdate() {
    if (this.productForm.valid) {
      let createObj: IPro = {
        ...this.productForm.value,
        productId: this.edit.productId
      }
      this.emitUpdate.emit(createObj)
      this.isInEditMode = false
      this.productForm.reset()
    }
  }

}
