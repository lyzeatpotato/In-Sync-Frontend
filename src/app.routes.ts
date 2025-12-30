import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./components/pages/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'bind',
    loadComponent: () => import('./components/pages/bind-partner/bind-partner.component').then(m => m.BindPartnerComponent),
  },
  {
    path: 'home',
    loadComponent: () => import('./components/pages/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'map',
    loadComponent: () => import('./components/game-map/game-map.component').then(m => m.GameMapComponent),
  },
  {
    path: 'tasks',
    loadComponent: () => import('./components/pages/tasks/tasks.component').then(m => m.TasksComponent),
  },
  {
    path: 'tasks/:type/:id',
    loadComponent: () => import('./components/pages/task-submission/task-submission.component').then(m => m.TaskSubmissionComponent),
  },
  {
    path: 'timeline',
    loadComponent: () => import('./components/pages/timeline/timeline.component').then(m => m.TimelineComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
  }
];
