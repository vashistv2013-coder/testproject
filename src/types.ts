export type GameCategory = 'indoor' | 'outdoor';

export interface Game {
  id: string;
  title: string;
  description: string;
  category: GameCategory;
  minPlayers: number;
  maxPlayers?: number;
  duration: string;
  difficulty: 'easy' | 'medium' | 'hard';
  image: string;
  instructions: string[];
}

export interface KidProfile {
  name: string;
  age: number;
  favoriteGames: string[];
  bio: string;
  avatar: string;
  energyLevel: 'low' | 'medium' | 'high';
}
