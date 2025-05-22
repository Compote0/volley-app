import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-match-list',
  standalone: true,
  templateUrl: './match-list.component.html',
  styleUrls: ['./match-list.component.css'],
  imports: [],
})
export class MatchListComponent implements OnInit {
  matches: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadMatches();
  }

  loadMatches(): void {
    this.http.get<any[]>('http://localhost:8080/api/matches')
      .subscribe(data => {
        this.matches = data;
      }, error => {
        console.error('Erreur lors du chargement des matchs', error);
      });
  }
}