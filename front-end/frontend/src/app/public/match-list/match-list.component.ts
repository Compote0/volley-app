import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService, Match } from '../../services/match.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-match-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './match-list.component.html',
  styleUrls: ['./match-list.component.css'],
})
export class MatchListComponent implements OnInit {
  matches: Match[] = [];

  constructor(
    private matchService: MatchService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.matchService.getAll().subscribe({
      next: (data) => {
        this.matches = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des matchs', err);
      },
    });
  }

  ajouterMatch() {
    this.router.navigate(['/admin/matchs/new']);
  }
  
  supprimerMatch(id: number) {
  if (confirm('Voulez-vous vraiment supprimer ce match ?')) {
    this.matchService.delete(id).subscribe({
      next: () => {
        this.matches = this.matches.filter(m => m.id !== id);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression du match', err);
        alert('Erreur lors de la suppression.');
      }
    });
  }
}


  modifierMatch(id: number) {
    this.router.navigate(['/admin/matchs/edit', id]);
  }
}
