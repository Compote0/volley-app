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

  ngOnInit() {
  this.loadMatches();

  this.matchWebSocketService.connect();

  this.wsSubscription = this.matchWebSocketService.matchUpdates$.subscribe(
    ({ event, data }) => {
      switch (event) {
        case 'match_created':
          this.matches.unshift(data);
          break;
        case 'match_updated':
          const index = this.matches.findIndex(m => m.id === data.id);
          if (index !== -1) {
            this.matches[index] = data;
          } else {
            this.matches.unshift(data);
          }
          this.matches = [...this.matches]; 
          break;
        case 'match_deleted':
          this.matches = this.matches.filter(m => m.id !== data.id);
          break;
      }
    }
  );
}


  loadMatches() {
    this.matchService.getAll().subscribe({
      next: (data) => {
        console.log('[loadMatches] Données brutes reçues :', data);
        this.matches = data.map((match) => ({
          ...match,
          dateHeure: new Date(match.dateHeure)  // Juste pour forcer l'objet Date si besoin
        }));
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
