import { Component, Input, OnInit } from '@angular/core';
import { IPro } from 'src/app/model/product';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {


  @Input() productobj! : IPro

  constructor() { }

  ngOnInit(): void {
  }

}
