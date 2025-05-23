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
  wsService: any;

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
            this.matches.unshift(this.formatMatch(data));
            break;
          case 'match_updated':
            this.matches = this.matches.map((m) =>
              m.id === data.id ? this.formatMatch(data) : m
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
      console.log('[loadMatches] Données brutes reçues :', data);

      this.matches = data.map((match) => {
        let parsedDate: Date | null = null;

        // Si dateHeure est un tableau de 5 nombres [yyyy, mm, dd, hh, mm]
        if (Array.isArray(match.dateHeure) && match.dateHeure.length >= 3) {
          const [year, month, day, hour = 0, minute = 0] = match.dateHeure;
          parsedDate = new Date(year, month - 1, day, hour, minute);
        }

        return {
          ...match,
          dateHeure: parsedDate,
        };
      });

      console.log('[loadMatches] Après conversion :', this.matches);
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
          this.matches = data.map(this.formatMatch);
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

  private formatMatch(match: Match): Match {
    const dateObj = match.dateHeure ? new Date(match.dateHeure) : null;
    return {
      ...match,
      dateHeure: dateObj && !isNaN(dateObj.getTime()) ? dateObj : null
    };
  }
}
