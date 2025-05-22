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

  modifierMatch(id: number) {
    this.router.navigate(['/admin/matchs/edit', id]);
  }
}
