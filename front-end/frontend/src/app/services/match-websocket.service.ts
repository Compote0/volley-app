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
    this.ws = new WebSocket('ws://localhost:8080/ws/matches');

    this.ws.onmessage = (message) => {
      this.ngZone.run(() => {
        const parsed = JSON.parse(message.data);
        this.matchUpdatesSubject.next(parsed);
      });
    };

    this.ws.onclose = () => {
      // Optionnel : reconnexion automatique si tu veux
      setTimeout(() => this.connect(), 5000);
    };
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
    }
  }
}
