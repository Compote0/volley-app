import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService } from '../../services/match.service';
import { Match } from '../../core/models/match.model';
import { MatchWebSocketService } from '../../services/match-websocket.service';
import { Subscription } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-matchs-en-direct',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './matchs-en-direct.component.html',
  styleUrls: ['./matchs-en-direct.component.css'],
})
export class MatchsEnDirectComponent implements OnInit, OnDestroy {
  matchs: Match[] = [];
  private wsSub?: Subscription;

  constructor(
    private matchService: MatchService,
    private matchWebSocketService: MatchWebSocketService
  ) {}

  ngOnInit() {
    this.loadMatches();
    this.matchWebSocketService.connect();

    this.wsSub = this.matchWebSocketService.matchUpdates$.subscribe((msg) => {
      console.log('WebSocket event reçu dans le composant:', msg);
      this.loadMatches();
    });
  }

  loadMatches() {
    this.matchService.getAll().subscribe((data) => {
      this.matchs = data
        .filter((m: Match) => m.statut === 'EN_COURS')
        .map((m: Match) => {
          return {
            ...m,
            dateHeure:
              typeof m.dateHeure === 'string'
                ? this.transformStringToDate(m.dateHeure)
                : m.dateHeure,
          };
        });
    });
  }

  transformStringToDate(dateStr: string): Date {
    if (!dateStr) return new Date();
    const parts = dateStr.split(',').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]);
  }

  ngOnDestroy() {
    if (this.wsSub) {
      this.wsSub.unsubscribe();
    }
    this.matchWebSocketService.disconnect();
  }
}
