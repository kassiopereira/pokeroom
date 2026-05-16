import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket = io('http://localhost:3000', {
    auth: {
      token: localStorage.getItem('auth_token'),
    },
  });

  joinRoom(roomId: string, user: any) {
    this.socket.emit('join-room', { roomId, user });
  }

  move(roomId: string, x: number, y: number) {
    this.socket.emit('move', { roomId, x, y });
  }

  onRoomState(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('room-state', (data) => observer.next(data));
    });
  }

  onPlayerMoved(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('player-moved', (data) => observer.next(data));
    });
  }

  onUserJoined(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('user-joined', (data) => observer.next(data));
    });
  }

  onUserLeft(): Observable<any> {
    return new Observable((observer) => {
      this.socket.on('user-left', (data) => observer.next(data));
    });
  }

  onPokemonSpawned() {
    return new Observable((observer) => {
      this.socket.on('pokemon-spawned', (data) => {
        observer.next(data);
      });
    });
  }
}
