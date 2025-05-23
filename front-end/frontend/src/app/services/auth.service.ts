import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Match } from '../core/models/match.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    const body = new URLSearchParams();
    body.set('username', username);
    body.set('password', password);

    return this.http.post<any>('http://localhost:8080/login', body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      withCredentials: true,
      responseType: 'json' as const,
    });
  }

  logout() {
    localStorage.removeItem('loggedIn');
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }
}
