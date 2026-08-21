/**
 * Generate 10 players (2 teams of 5) as CSV.
 * Run: node scripts/generate-players.mjs > public/data/players.csv
 */
import { createId } from '@paralleldrive/cuid2';

function vary(base, range = 10) {
  return Math.max(1, Math.min(100, base + Math.floor(Math.random() * range * 2) - range));
}

const NAMES_HOME = ['Grok', 'Thud', 'Brak', 'Snik', 'Vorg'];
const NAMES_AWAY = ['Zult', 'Krag', 'Murp', 'Dren', 'Flib'];

const BASE = { int: 50, str: 50, moral: 50, speed: 50, skill: 50, aggr: 50, stamina: 100 };

console.log('id,name,team,species,mesh,intelligence,strength,moral,speed,skill,aggressivity,stamina');

for (let i = 0; i < 5; i++) {
  console.log([
    createId(), NAMES_HOME[i], 'home', 'human', 'human.glb',
    vary(BASE.int), vary(BASE.str), vary(BASE.moral), vary(BASE.speed),
    vary(BASE.skill), vary(BASE.aggr), vary(BASE.stamina),
  ].join(','));
}

for (let i = 0; i < 5; i++) {
  console.log([
    createId(), NAMES_AWAY[i], 'away', 'human', 'human.glb',
    vary(BASE.int), vary(BASE.str), vary(BASE.moral), vary(BASE.speed),
    vary(BASE.skill), vary(BASE.aggr), vary(BASE.stamina),
  ].join(','));
}
