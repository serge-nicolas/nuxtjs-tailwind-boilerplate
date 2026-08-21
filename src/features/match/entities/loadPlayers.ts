import type { CharacterStats } from './types';

export interface PlayerData {
  id: string;
  name: string;
  team: 'home' | 'away';
  species: string;
  mesh: string;
  stats: CharacterStats;
}

export async function loadPlayers(url = '/data/players.csv'): Promise<PlayerData[]> {
  const res = await fetch(url);
  const text = await res.text();
  const lines = text.trim().split('\n');
  const header = lines[0]!.split(',');
  const col = (name: string) => header.indexOf(name);

  return lines.slice(1).map((line) => {
    const c = line.split(',');
    const num = (name: string) => Number(c[col(name)]);
    return {
      id: c[col('id')]!,
      name: c[col('name')]!,
      team: c[col('team')]! as 'home' | 'away',
      species: c[col('species')]!,
      mesh: c[col('mesh')]!,
      stats: {
        intelligence: num('intelligence'),
        strength: num('strength'),
        moral: num('moral'),
        speed: num('speed'),
        skill: num('skill'),
        aggressivity: num('aggressivity'),
        stamina: num('stamina'),
        maxStamina: num('stamina'),
      },
    };
  });
}
