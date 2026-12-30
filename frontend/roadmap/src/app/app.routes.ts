import { Routes } from '@angular/router';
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
    path:'creation',
    loadComponent: () => import('./pages/creation/creation').then(m => m.Creation),
  },
  {
  path: 'lifeareas',
  loadComponent: () => import('./pages/lifeareas-all/lifeareas-all').then(m => m.LifeareasAll),
  },
  {
    path:'lifeareas/:category',
    loadComponent: () => import('./pages/lifeareas-grid/lifeareas-grid').then(m => m.LifeareasGrid),
  },
  {
    path:'profile',
    loadComponent:() => import('./pages/profile/profile').then(m => m.Profile),
  },
  {
    path: 'trackers',
    loadComponent: () => import('./pages/media-tracker/media-tracker').then(m => m.MediaTracker),
  },
  {
    path: 'journal',
    loadComponent: () => import('./pages/journal/journal').then(m => m.Journal),
  }

];
