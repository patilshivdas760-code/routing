import { Component, OnInit } from '@angular/core';
import { productdata } from 'src/app/const/product';
import { IPro } from 'src/app/model/product';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {


  editId!: IPro
  productarr: IPro[] = productdata

  constructor() { }

  ngOnInit(): void {
  }

  onAdd(product: IPro) {
    this.productarr.unshift(product)
  }
  onRemove(productId: string) {
    let value = this.productarr.findIndex(p => p.productId === productId)
    if (value > -1) {
      this.productarr.splice(value, 1)
    }
  }
  onEdit(product: IPro) {
    this.editId = product
  }
  onUpdate(product: IPro) {
    let getIndex = this.productarr.findIndex(p => p.productId === product.productId)
    this.productarr[getIndex] = product
  }

}
