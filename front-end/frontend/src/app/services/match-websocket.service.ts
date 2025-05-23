import { Injectable, NgZone } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export interface MatchUpdate {
  event: string;
  data: any;
}

@Injectable({
  providedIn: 'root',
})
export class MatchWebSocketService {
  private ws!: WebSocket;
  private matchUpdatesSubject = new Subject<MatchUpdate>();

  // Observable pour que les composants s'abonnent
  public matchUpdates$: Observable<MatchUpdate> = this.matchUpdatesSubject.asObservable();

  constructor(private ngZone: NgZone) {}

  connect(): void {
    if (typeof window === 'undefined' || !('WebSocket' in window)) {
      console.warn('WebSocket not supported or running on server');
      return;
    }

    // Ne pas créer plusieurs connexions si déjà connectés
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      console.log('WebSocket already connected or connecting');
      return;
    }

    this.ws = new WebSocket('ws://localhost:8080/ws/matches');

    this.ws.onopen = () => {
      console.log('WebSocket connected');
    };

    this.ws.onmessage = (message: MessageEvent) => {
      this.ngZone.run(() => {
        try {
          console.log('Message WebSocket reçu:', message.data);
          const parsed: MatchUpdate = JSON.parse(message.data);
          this.matchUpdatesSubject.next(parsed);
        } catch (error) {
          console.error('Erreur lors du parsing du message WebSocket', error);
        }
      });
    };

    this.ws.onclose = (event: CloseEvent) => {
      console.log(`WebSocket closed (code: ${event.code}), reconnecting in 5 seconds...`);
      setTimeout(() => this.connect(), 5000);
    };

    this.ws.onerror = (error: Event) => {
      console.error('WebSocket error:', error);
    };
  }

  disconnect(): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.close();
    }
  }
}
