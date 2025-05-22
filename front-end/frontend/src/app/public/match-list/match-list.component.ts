import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService, Match } from '../../services/match.service';

@Component({
  selector: 'app-match-list',
  standalone: true,
  imports: [CommonModule], // ⬅️ ici c’est essentiel
  templateUrl: './match-list.component.html',
  styleUrls: ['./match-list.component.css']
})
export class MatchListComponent {
  matches: Match[] = [];

  constructor(private matchService: MatchService) {}

  ngOnInit(): void {
    this.matchService.getAll().subscribe(data => {
      this.matches = data;
    });
  }
}
