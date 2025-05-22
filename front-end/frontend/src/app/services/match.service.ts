import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Match {
  id: number;
  equipeA: string;
  equipeB: string;
  dateHeure: string;
  lieu: string;
  scoreA: number;
  scoreB: number;
}

@Injectable({
  providedIn: 'root',
})
export class MatchService {
  private apiUrl = 'http://localhost:8080/api/matches';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Match[]> {
    return this.http.get<Match[]>(this.apiUrl);
  }

  getById(id: number): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/${id}`);
  }
  create(match: Match): Observable<Match> {
  return this.http.post<Match>(this.apiUrl, match);
}
createWithImage(data: FormData): Observable<any> {
  return this.http.post(`${this.apiUrl}`, data);
}


}
