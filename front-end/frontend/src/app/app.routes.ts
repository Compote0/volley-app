import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MatchListComponent } from './public/match-list/match-list.component';
import { MatchDetailsComponent } from './public/match-detail/match-detail.component';
import { MatchFormComponent } from './admin/match-form/match-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'matchs', pathMatch: 'full' },
  { path: 'matchs', component: MatchListComponent },
  { path: 'matchs/:id', component: MatchDetailsComponent },
  { path: 'admin/matchs/new', component: MatchFormComponent },
  { path: 'admin/matchs/edit/:id', component: MatchFormComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
