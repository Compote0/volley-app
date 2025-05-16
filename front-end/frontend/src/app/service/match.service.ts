// src/app/services/match.service.ts
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MatchService {

  private baseUrl = 'http://localhost:8080/api/admin/matches';
  private authHeader: HttpHeaders | null = null;

  constructor(private http: HttpClient, private authService: AuthService) {}

  setAuth(username: string, password: string) {
    this.authHeader = new HttpHeaders({
      'Authorization': 'Basic ' + btoa(username + ':' + password)
    });
  }

  getRecentMatches() {
    return this.http.get(`${this.baseUrl}/recent`, { headers: this.authHeader! });
  }
}
