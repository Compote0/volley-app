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

  createWithImage(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/addWithImage`, formData);
  }

  getAll(): Observable<any> {
    return this.http.get(`${this.apiUrl}`);
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  update(id: number, match: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, match);
  }
  create(match: FormData): Observable<Match> {
    return this.http.post<Match>(this.apiUrl, match);
  }
}
