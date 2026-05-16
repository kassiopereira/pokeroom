export interface Pokemon {
  id: string;
  name: string;
  sprite:string;
  types: { type: { name: string } }[];
  x: number;
  y: number;
}
