import { Component, computed, inject, OnInit } from '@angular/core';
import { MapService } from '../../core/services/map.service';
import { MapStore } from '../../core/store/map.store';
import { Player } from '../../core/models/player.model';
import { Pokemon } from '../../core/models/pokemon.model';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-default',
  templateUrl: './default.html',
  styleUrl: './default.scss',
  imports: [JsonPipe],
})
export class Default implements OnInit {
  mapService = inject(MapService);
  mapStore = inject(MapStore);

  playersList = computed<Player[]>(() =>
    Object.values(this.mapStore.players() as Record<string, Player>),
  );

  pokemonsList = computed<Pokemon[]>(() => {
    const pokemons = this.mapStore.pokemons();

    return Object.values(pokemons || {});
  });

  ngOnInit() {
    this.mapService.init('default-map', { name: 'Trainer' });
  }
}
