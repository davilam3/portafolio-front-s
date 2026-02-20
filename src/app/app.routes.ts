import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProjectsComponent } from './pages/projects/projects';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'proyectos/:id', component: ProjectsComponent },
  { path: 'proyectos', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];