import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService, Match } from '../../services/match.service';
import { MatchWebSocketService } from '../../services/match-websocket.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-matchs-en-direct',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './matchs-en-direct.component.html',
  styleUrls: ['./matchs-en-direct.component.css']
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
      console.log('WebSocket event:', msg.event, msg.data);
      this.loadMatches();
    });
  }

  loadMatches() {
    this.matchService.getAll().subscribe((data) => {
      this.matchs = data.filter((m: Match) => m.statut === 'EN_COURS');
    });
  }

  ngOnDestroy() {
    this.wsSub?.unsubscribe();
    this.matchWebSocketService.disconnect();
  }
}