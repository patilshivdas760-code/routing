import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashboardComponent } from '../routing/home-dashboard/home-dashboard.component';
import { UsersDashboardComponent } from '../routing/users-dashboard/users-dashboard.component';
import { ProductDashboardComponent } from '../routing/product-dashboard/product-dashboard.component';
import { PostsDashboardComponent } from '../routing/posts-dashboard/posts-dashboard.component';
import { MoviesDashboardComponent } from '../routing/movies-dashboard/movies-dashboard.component';
import { StudentDashboardComponent } from '../routing/student-dashboard/student-dashboard.component';

const routes: Routes = [
  {
    path: 'home',
    component: HomeDashboardComponent,
  },
  {
    path: 'users',
    component: UsersDashboardComponent,
  },
  {
    path: 'products',
    component: ProductDashboardComponent,
  },
  {
    path: 'post',
    component: PostsDashboardComponent,
  },
  {
    path: 'movies',
    component : MoviesDashboardComponent
  },
   {
    path: 'student',
    component : StudentDashboardComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
})
export class approutingmodule {}
