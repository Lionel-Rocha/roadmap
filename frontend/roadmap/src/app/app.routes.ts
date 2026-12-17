import { Routes } from '@angular/router';
import {LifeareasGrid} from './pages/lifeareas-grid/lifeareas-grid';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
  },
  {
  path: 'lifeareas',
  loadComponent: () => import('./pages/lifeareas-grid/lifeareas-grid').then(m => m.LifeareasGrid),
  },
  {
    path:'profile',
    loadComponent:() => import('./pages/profile/profile').then(m => m.Profile),
  }

];
