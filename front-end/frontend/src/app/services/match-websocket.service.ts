import { Injectable, NgZone } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MatchWebSocketService {
  private ws!: WebSocket;
  private matchUpdatesSubject = new Subject<{ event: string; data: any }>();

  matchUpdates$ = this.matchUpdatesSubject.asObservable();

  constructor(private ngZone: NgZone) {}

  connect() {
    if (typeof window === 'undefined' || !('WebSocket' in window)) {
      console.warn('WebSocket not supported or running on server');
      return;
    }
    this.ws = new WebSocket('ws://localhost:8080/ws/matches');

    this.ws.onopen = () => {
      console.log('WebSocket connected');
    };

    this.ws.onmessage = (message) => {
      this.ngZone.run(() => {
        console.log('Message WebSocket reçu:', message.data);
        const parsed = JSON.parse(message.data);
        this.matchUpdatesSubject.next(parsed);
      });
    };

    this.ws.onclose = () => {
      console.log('WebSocket closed, retrying...');
      setTimeout(() => this.connect(), 5000);
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
    }
  }
}
