export type Rarity = 'comum' | 'rara' | 'brilhante';

export interface Sticker {
  id: number;
  name: string;
  country: string;
  photo: string;
  collected: boolean;
  group: string;
  rarity: Rarity;
}