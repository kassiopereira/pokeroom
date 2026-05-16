import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { Pokemon, PokemonListResponse, PokemonTypeListResponse } from '../models/pokemon.models';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = environment.apiUrl;
  private readonly pokemonUrl = `${this.apiUrl}/pokemon`;
  private readonly typeUrl = `${this.apiUrl}/type`;

  getPokemons(limit = 20, offset = 0): Observable<PokemonListResponse> {
    const params = new HttpParams()
      .set('limit', limit)
      .set('offset', offset);

    return this.http
      .get<PokemonListResponse>(this.pokemonUrl, { params })
      .pipe(catchError(this.handleError));
  }

  getPokemonByNameOrId(nameOrId: string | number): Observable<Pokemon> {
    return this.http
      .get<Pokemon>(`${this.pokemonUrl}/${nameOrId}`)
      .pipe(catchError(this.handleError));
  }

  searchPokemonByName(name: string): Observable<Pokemon> {
    return this.getPokemonByNameOrId(name.toLowerCase().trim());
  }

  getPokemonImage(pokemon: Pokemon): string | null {
    return (
      pokemon.sprites.other?.['official-artwork']?.front_default ??
      pokemon.sprites.front_default
    );
  }

  private handleError(error: HttpErrorResponse) {
    if (error.status === 404) {
      return throwError(() => new Error('Pokémon not found'));
    }

    return throwError(() => new Error('Error occurred while fetching Pokémon data'));
  }

  getPokemonTypes(): Observable<PokemonTypeListResponse> {
    return this.http
      .get<PokemonTypeListResponse>(this.typeUrl)
      .pipe(catchError(this.handleError));
  }
}
