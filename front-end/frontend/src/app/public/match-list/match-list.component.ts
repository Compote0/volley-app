import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService } from '../../services/match.service';
import { Match } from '../../core/models/match.model';
import { MatchWebSocketService } from '../../services/match-websocket.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-match-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './match-list.component.html',
  styleUrls: ['./match-list.component.css'],
})
export class MatchListComponent implements OnInit, OnDestroy {
  filtreSelectionne: string = 'TOUS';

  matches: Match[] = [];
  private wsSubscription!: Subscription;

  constructor(
    private matchService: MatchService,
    private matchWebSocketService: MatchWebSocketService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMatches();

    this.matchWebSocketService.connect();

    this.wsSubscription = this.matchWebSocketService.matchUpdates$.subscribe({
      next: ({ event, data }) => {
        switch (event) {
          case 'match_created':
            this.matches.unshift(data);
            break;
          case 'match_updated':
            this.matches = this.matches.map((m) =>
              m.id === data.id ? data : m
            );
            break;
          case 'match_deleted':
            this.matches = this.matches.filter((m) => m.id !== data.id);
            break;
        }
      },
    });
  }

  loadMatches() {
    this.matchService.getAll().subscribe({
      next: (data) => {
        this.matches = data.map((match) => {
          // Vérifier que dateHeure est une chaîne, sinon on garde la valeur
          if (typeof match.dateHeure === 'string') {
            // Convertir la chaîne en tableau de nombres
            const parts = match.dateHeure.split(',').map(Number);
            // Ajuster le mois -1 car JS commence à 0 pour les mois
            if (parts.length >= 2) {
              parts[1] = parts[1] - 1;
            }
            // Créer la date en passant les arguments un par un
            const date = new Date(
              parts[0],
              parts[1],
              parts[2] || 1,
              parts[3] || 0,
              parts[4] || 0
            );
            return {
              ...match,
              dateHeure: date,
            };
          }
          return match;
        });
      },
      error: (err) => {
        console.error('Erreur lors du chargement des matchs', err);
      },
    });
  }

  onFiltreChange() {
    if (this.filtreSelectionne === 'RECENTS') {
      this.matchService.getRecents().subscribe({
        next: (data) => {
          this.matches = data;
        },
        error: (err) => {
          console.error('Erreur lors du filtrage des matchs récents', err);
        },
      });
    } else {
      this.loadMatches();
    }
  }

  supprimerMatch(id: number) {
    if (confirm('Voulez-vous vraiment supprimer ce match ?')) {
      this.matchService.delete(id).subscribe({
        next: () => {
          this.matches = this.matches.filter((m) => m.id !== id);
        },
        error: (err) => {
          console.error('Erreur lors de la suppression du match', err);
        },
      });
    }
  }

  ajouterMatch() {
    this.router.navigate(['/admin/matchs/new']);
  }

  modifierMatch(id: number) {
    this.router.navigate(['/admin/matchs/edit', id]);
  }

  ngOnDestroy(): void {
    this.wsSubscription?.unsubscribe();
    this.matchWebSocketService.disconnect();
  }
}
