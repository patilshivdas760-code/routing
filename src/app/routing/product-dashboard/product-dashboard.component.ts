import { Component, OnInit } from '@angular/core';
import { productdata } from 'src/app/const/product';
import { IPro } from 'src/app/model/product';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {


  productarr : IPro[] = productdata

  constructor() { }

  ngOnInit(): void {
  }

}
