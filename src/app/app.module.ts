import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { RoutingComponent } from './routing/routing.component';
import { HomeDashboardComponent } from './routing/home-dashboard/home-dashboard.component';
import { UsersDashboardComponent } from './routing/users-dashboard/users-dashboard.component';
import { ProductDashboardComponent } from './routing/product-dashboard/product-dashboard.component';
import { NavbarComponent } from './routing/navbar/navbar.component';
import { approutingmodule } from './routing.main/app-routing.module';
import { RouterModule } from '@angular/router';

import { PostsDashboardComponent } from './routing/posts-dashboard/posts-dashboard.component';
import { PostsCardComponent } from './routing/posts-card/posts-card.component';
import { MoviesDashboardComponent } from './routing/movies-dashboard/movies-dashboard.component';
import { MoviesCardComponent } from './routing/movies-card/movies-card.component';
import { StudentDashboardComponent } from './routing/student-dashboard/student-dashboard.component';
import { StudentCardComponent } from './routing/student-card/student-card.component';
import { UsersCardComponent } from './routing/users-card/users-card.component';
import { ProductCardComponent } from './routing/product-card/product-card.component';
import { MoviesFormComponent } from './routing/movies-form/movies-form.component';
import { FormsModule } from '@angular/forms';
import { ProductFormComponent } from './routing/product-form/product-form.component';

@NgModule({
  declarations: [
    AppComponent,
    RoutingComponent,
    HomeDashboardComponent,
    UsersDashboardComponent,
    ProductDashboardComponent,
    NavbarComponent,
    PostsDashboardComponent,
    PostsCardComponent,
    MoviesDashboardComponent,
    MoviesCardComponent,
    StudentDashboardComponent,
    StudentCardComponent,
    UsersCardComponent,
    ProductCardComponent,
    MoviesFormComponent,
    ProductFormComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    approutingmodule,
    RouterModule,
    HttpClientModule,
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    MatProgressBarModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule { }
