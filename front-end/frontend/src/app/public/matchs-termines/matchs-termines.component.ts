import { Component, OnInit } from '@angular/core';
import { MatchService } from '../../services/match.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-match-termine',
  standalone: true,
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
        this.matches = data
  .filter((match: any) => match.statut === 'TERMINE')
  .map((match: any) => ({
    ...match,
    dateHeure: this.arrayToDate(match.dateHeure)
  }));

      },
      error: (err) => {
        console.error('Erreur lors du chargement des matchs terminés :', err);
      }
    });
  }
  private arrayToDate(value: any): Date {
  if (Array.isArray(value) && value.length >= 3) {
    const [year, month, day, hour = 0, minute = 0] = value;
    return new Date(year, month - 1, day, hour, minute);
  }
  return value instanceof Date ? value : new Date();
}

}
