import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private apiUrl = 'http://localhost:8080/api/matchs';

  constructor(private http: HttpClient) {}

  createWithImage(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/addWithImage`, formData);
  }

  getAll(): Observable<any> {
    return this.http.get(`${this.apiUrl}/all`);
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
}