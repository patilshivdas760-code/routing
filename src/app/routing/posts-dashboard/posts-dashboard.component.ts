import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { SevicesApiService } from 'src/app/sevices-api.service';

@Component({
  selector: 'app-posts-dashboard',
  templateUrl: './posts-dashboard.component.html',
  styleUrls: ['./posts-dashboard.component.scss'],
})
export class PostsDashboardComponent implements OnInit {
  postdata: Ipost[] = [];

  constructor(private _serviceapiservice: SevicesApiService) {}

  ngOnInit(): void {
    this._serviceapiservice.fetchposts().subscribe({
      next: (data) => {
        this.postdata = data;
      },
      error: (err) => {},
    });
  }
}
