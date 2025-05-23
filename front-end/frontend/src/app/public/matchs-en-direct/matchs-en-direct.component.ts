import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService, Match } from '../../services/match.service';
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
      this.matchs = data.filter((m: Match) => m.statut === 'EN_COURS');
    });
  }

  ngOnDestroy() {
    this.wsSub = this.matchWebSocketService.matchUpdates$.subscribe(
      ({ event, data }) => {
        switch (event) {
          case 'match_created':
            if (data.statut === 'EN_COURS') this.matchs.unshift(data);
            break;
          case 'match_updated':
            if (data.statut === 'EN_COURS') {
              const index = this.matchs.findIndex((m) => m.id === data.id);
              if (index !== -1) {
                this.matchs[index] = data;
              } else {
                this.matchs.unshift(data);
              }
            } else {
              this.matchs = this.matchs.filter((m) => m.id !== data.id);
            }
            break;
          case 'match_deleted':
            this.matchs = this.matchs.filter((m) => m.id !== data.id);
            break;
        }
      }
    );
    this.matchWebSocketService.disconnect();
  }
}
