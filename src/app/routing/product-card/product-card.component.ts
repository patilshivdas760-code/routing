import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IPro } from 'src/app/model/product';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {


  @Output() emitRemove: EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEdit: EventEmitter<IPro> = new EventEmitter<IPro>()
  @Input() productobj!: IPro

  constructor() { }

  ngOnInit(): void {
  }

  onRemove(productId: string) {
    this.emitRemove.emit(productId)
  }
  onEdit(productobj: IPro) {
    this.emitEdit.emit(productobj)
  }

}
