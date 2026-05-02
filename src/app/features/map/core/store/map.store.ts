import { signalStore, withState, withMethods, patchState } from '@ngrx/signals';
import { Player } from '../models/player.model';
import { Pokemon } from '../models/pokemon.model';

interface MapState {
  players: Record<string, Player>;
  pokemons: Record<string, Pokemon>;
  roomId: string;
}

export const MapStore = signalStore(
  { providedIn: 'root' },

  withState<MapState>({
    players: {},
    pokemons: {},
    roomId: '',
  }),

  withMethods((store) => ({
    setRoom(roomId: string) {
      patchState(store, { roomId });
    },

    setPlayers(players: Record<string, Player>) {
      patchState(store, { players });
    },

    updatePlayer(id: string, data: Partial<Player>) {
      patchState(store, {
        players: {
          ...store.players(),
          [id]: {
            ...store.players()[id],
            ...data,
          },
        },
      });
    },

    addPlayer(id: string, player: Player) {
      patchState(store, {
        players: {
          ...store.players(),
          [id]: player,
        },
      });
    },

    removePlayer(id: string) {
      const updated = { ...store.players() };
      delete updated[id];

      patchState(store, { players: updated });
    },

    addPokemon(id: string, pokemon: Pokemon) {
      patchState(store, {
        pokemons: {
          ...store.pokemons(),
          [id]: pokemon,
        },
      });
    },

    setPokemons(pokemons: Record<string, Pokemon>) {
      patchState(store, { pokemons });
    },

    reset() {
      patchState(store, {
        players: {},
        pokemons: {},
        roomId: '',
      });
    },
  })),
);
