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
        let dateHeureFinale: Date;

        if (Array.isArray(m.dateHeure)) {
          // Tableau [YYYY, MM, DD, HH, mm]
          const [year, month, day, hour = 0, minute = 0] = m.dateHeure;
          dateHeureFinale = new Date(year, month - 1, day, hour, minute);
        } else if (typeof m.dateHeure === 'string' || m.dateHeure instanceof Date) {
          dateHeureFinale = new Date(m.dateHeure);
        } else {
          // Valeur null ou invalide
          dateHeureFinale = new Date(); // Valeur par défaut : maintenant
        }

        return {
          ...m,
          dateHeure: dateHeureFinale,
        };
      });
  });
}




  transformStringToDate(dateStr: string): Date {
  if (!dateStr) return new Date('Invalid');
  
  const parts = dateStr.split(',').map(Number);
  if (parts.length < 2 || parts.some(isNaN)) {
    return new Date('Invalid');
  }

  const [year, month, day = 1, hour = 0, minute = 0] = parts;
  return new Date(year, month - 1, day, hour, minute);
}


  ngOnDestroy() {
    if (this.wsSub) {
      this.wsSub.unsubscribe();
    }
    this.matchWebSocketService.disconnect();
  }
}
