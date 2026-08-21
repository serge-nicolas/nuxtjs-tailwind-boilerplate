import type { Mesh } from '@babylonjs/core';

export interface CharacterStats {
  intelligence: number;
  strength: number;
  moral: number;
  speed: number;
  skill: number;
  aggressivity: number;
  stamina: number;
  maxStamina: number;
}

export interface Character {
  id: string;
  name: string;
  race: 'human';
  stats: CharacterStats;
  team: 'home' | 'away';
  state: 'alive' | 'dead' | 'frozen' | 'ko';
  mesh: Mesh;
}
