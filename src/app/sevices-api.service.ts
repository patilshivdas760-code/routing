import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from './model/post';

@Injectable({
  providedIn: 'root'
})
export class SevicesApiService {
  
  BASE_url : string = environment.BASE_URL
  POST_URL : string = `${this.BASE_url}/posts`

  constructor(
    private _httpclient : HttpClient
  ) { }
  fetchposts() : Observable<Ipost[]>{
    return this._httpclient.get<Ipost[]>(this.POST_URL)
  }
}
