import { SocketService } from './../../../../../../server/sockets/socket';
import { MapStore } from '../store/map.store';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MapService {
  socket = inject(SocketService);
  store = inject(MapStore);

  constructor() {
    this.socket.onPokemonSpawned().subscribe((pokemon: any) => {
      this.store.addPokemon(pokemon.id, pokemon);
    });
  }

  init(roomId: string, user: { name: string }) {
    this.store.setRoom(roomId);

    this.socket.joinRoom(roomId, user);

    this.listenSocket(roomId);
  }
  private listenSocket(roomId: string) {
    this.socket.onRoomState().subscribe((state) => {
      this.store.setPlayers(state.players);
      this.store.setPokemons(state.pokemons);
    });

    this.socket.onPlayerMoved().subscribe(({ id, x, y }) => {
      this.store.updatePlayer(id, { x, y });
    });

    this.socket.onUserJoined().subscribe(({ id, user }) => {
      this.store.addPlayer(id, user);
    });

    this.socket.onUserLeft().subscribe((id) => {
      this.store.removePlayer(id);
    });
  }

  move(x: number, y: number) {
    const roomId = this.store.roomId();

    if (!roomId) return;

    this.socket.move(roomId, x, y);
  }

  destroy() {
    this.store.reset();
  }
}
