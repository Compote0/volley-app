import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { Match } from '../../core/models/match.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-match-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './match-detail.component.html',
  styleUrls: ['./match-detail.component.css'],
})
export class MatchDetailComponent implements OnInit {
  match?: Match;

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.matchService.getById(id).subscribe((data) => {
      if (Array.isArray(data.dateHeure)) {
        const parts = data.dateHeure.map(Number) as [number, number, number?, number?, number?];
data.dateHeure = new Date(...parts);

        if (parts.length >= 2) parts[1] = parts[1] - 1;
        data.dateHeure = new Date(...parts);
      } else if (typeof data.dateHeure === 'string') {
        data.dateHeure = new Date(data.dateHeure);
      }

      this.match = data;
    });
  }
}
