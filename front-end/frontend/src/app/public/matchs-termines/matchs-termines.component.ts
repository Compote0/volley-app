import { Component, OnInit } from '@angular/core';
import { MatchService } from '../../services/match.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-match-termine',
  imports: [CommonModule],
  templateUrl: './matchs-termines.component.html',
  styleUrls: ['./matchs-termines.component.css']
})
export class MatchTermineComponent implements OnInit {
  matches: any[] = [];

  constructor(private matchService: MatchService) {}

  ngOnInit(): void {
    this.matchService.getAll().subscribe({
      next: (data) => {
        this.matches = data.filter((match: any) => match.statut === 'TERMINE');
      },
      error: (err) => {
        console.error('Erreur lors du chargement des matchs terminés :', err);
      }
    });
  }
}