export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
  cries: {
    legacy?: string;
    latest: string;
  }
  abilities: Array<{
    ability: {
      name: string;
      url: string;
    }
    is_hiden: boolean;
    slot: number;
  }>;
  base_experience: number;
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    }
  }>


}

export interface PokemonTypeListResponse {
  count: number;
  results: PokemonTypeItem[];
}

export interface PokemonTypeItem {
  name: string;
  url: string;
}
