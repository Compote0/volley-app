import { Component, OnInit } from '@angular/core';
import { MatchService, Match } from '../../services/match.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-match-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './match-list.component.html',
  styleUrls: ['./match-list.component.css'],
})
export class MatchListComponent implements OnInit {
  matchs: Match[] = [];

  constructor(private matchService: MatchService, private router: Router) {}

  ngOnInit(): void {
    this.matchService.getAll().subscribe((data) => {
      this.matchs = data;
    });
  }

  goToDetails(id: number): void {
    this.router.navigate(['/matchs', id]);
  }
}
