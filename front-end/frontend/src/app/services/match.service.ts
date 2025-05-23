import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type Match = {
  id: number;
  equipeA: string;
  equipeB: string;
  dateHeure: string;
  lieu: string;
  scoreA: number;
  scoreB: number;
  statut: string;
  imagePath?: string;
};

@Injectable({
  providedIn: 'root',
})
export class MatchService {
  private apiUrl = 'http://localhost:8080/api/matches';

  constructor(private http: HttpClient) {}

  create(matchData: FormData): Observable<Match> {
    return this.http.post<Match>(this.apiUrl, matchData);
  }

  getAll(): Observable<Match[]> {
    return this.http.get<Match[]>(this.apiUrl);
  }

  getById(id: number): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/${id}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getRecents(): Observable<Match[]> {
  return this.http.get<Match[]>('http://localhost:8080/api/matches/recents');
}

  update(id: number, match: Match): Observable<Match> {
    return this.http.put<Match>(`${this.apiUrl}/${id}`, match);
  }
}
