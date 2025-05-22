import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MatchListComponent } from './public/match-list/match-list.component';
import { MatchDetailComponent } from './public/match-detail/match-detail.component';
import { MatchFormComponent } from './admin/match-form/match-form.component';
import { LoginComponent } from './admin/login/login.component';


export const routes: Routes = [
  { path: '', redirectTo: 'matchs', pathMatch: 'full' },
  { path: 'matchs', component: MatchListComponent },
  { path: 'matchs/:id', component: MatchDetailComponent },
  { path: 'admin/matchs/new', component: MatchFormComponent }, // ✅ Ajout ici
  { path: 'admin/matchs/edit/:id', component: MatchFormComponent },
  { path: 'login', component: LoginComponent },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
