import { Routes } from '@angular/router';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'matchs',
    pathMatch: 'full',
  },
  {
    path: 'matchs',
    canActivate: [AuthGuard],
    data: { role: 'ROLE_ADMIN' },
    loadComponent: () =>
      import('./public/match-list/match-list.component').then(m => m.MatchListComponent)
  }
  ,
  {
    path: 'matchs/:id',
    loadComponent: () =>
      import('./public/match-detail/match-detail.component').then(
        (m) => m.MatchDetailComponent
      ),
  },
  {
    path: 'admin/matchs/new',
    loadComponent: () =>
      import('./admin/match-form/match-form.component').then(
        (m) => m.MatchFormComponent
      ),
  },
  {
    path: 'admin/matchs/edit/:id',
    loadComponent: () =>
      import('./admin/match-form/match-form.component').then(
        (m) => m.MatchFormComponent
      ),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./admin/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'matchs-termines',
    loadComponent: () =>
      import('./public/matchs-termines/matchs-termines.component').then(
        (m) => m.MatchTermineComponent
      ),
  },
  {
    path: 'matchs-en-direct',
    loadComponent: () =>
      import('./public/matchs-en-direct/matchs-en-direct.component').then(
        (m) => m.MatchsEnDirectComponent
      ),
  },
];
