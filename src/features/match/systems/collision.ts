import type { Scene } from '@babylonjs/core';
import type { Character } from '../entities/types';
import type { Flonk } from '../entities/createFlonk';
import { PITCH, ZONES } from '../pitch/pitch.constants';

export interface CollisionState {
  getCollisions: () => string[];
  setInRiver: (v: boolean) => void;
}

const CHAR_RADIUS = 6;
const FLONK_RADIUS = 3;
const KO_DURATION = 3000; // ms before KO character gets back up
const FIGHT_COOLDOWN = 2000; // ms before same pair can fight again

export function setupCollision(
  scene: Scene,
  controlled: Character,
  allCharacters: Character[],
  flonk: Flonk | null,
): CollisionState {
  let skipRiverBlock = false;
  const collisions: string[] = [];
  const fightCooldowns = new Map<string, number>(); // "id1-id2" -> timestamp

  function doFight(a: Character, b: Character): void {
    const key = [a.id, b.id].sort().join('-');
    const now = Date.now();
    if (fightCooldowns.has(key) && now - fightCooldowns.get(key)! < FIGHT_COOLDOWN) return;
    fightCooldowns.set(key, now);

    const rollA = Math.random() * 100 + a.stats.strength;
    const rollB = Math.random() * 100 + b.stats.strength;
    const loser = rollA >= rollB ? b : a;

    loser.state = 'ko';
    // Drop flonk if carrying
    if (flonk && flonk.carrier === loser) {
      flonk.drop();
    }
    // Lay flat on ground
    loser.mesh.rotationQuaternion = null;
    loser.mesh.rotation.x = Math.PI / 2;
    loser.mesh.position.y = 0;

    // Get back up after KO_DURATION
    setTimeout(() => {
      if (loser.state === 'ko') {
        loser.state = 'alive';
        loser.mesh.rotation.x = 0;
      }
    }, KO_DURATION);
  }
  const halfW = PITCH.WIDTH / 2;
  const halfL = PITCH.LENGTH / 2;

  // Precompute moat Z ranges
  const moats: { name: string; side: 'home' | 'away'; zStart: number; zEnd: number }[] = [];
  let zCursor = -halfL;
  for (const zone of ZONES) {
    if (zone.name === 'moat-home') {
      moats.push({ name: 'river-home', side: 'home', zStart: zCursor, zEnd: zCursor + zone.height });
    }
    if (zone.name === 'moat-away') {
      moats.push({ name: 'river-away', side: 'away', zStart: zCursor, zEnd: zCursor + zone.height });
    }
    zCursor += zone.height;
  }

  scene.onBeforeRenderObservable.add(() => {
    collisions.length = 0;
    const pos = controlled.mesh.position;

    // Check against other characters — push apart if overlapping
    for (const other of allCharacters) {
      if (other.id === controlled.id) continue;
      if (other.state !== 'alive' || controlled.state !== 'alive') continue;
      const dx = pos.x - other.mesh.position.x;
      const dz = pos.z - other.mesh.position.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const minDist = CHAR_RADIUS * 2;
      if (dist < minDist) {
        collisions.push(`${other.id} (${other.team})`);
        // Push controlled character out of overlap
        if (dist > 0.01) {
          const overlap = minDist - dist;
          const nx = dx / dist;
          const nz = dz / dist;
          pos.x += nx * overlap;
          pos.z += nz * overlap;
        } else {
          pos.x += 1;
        }
        // Strength fight — only between alive characters on different teams
        if (other.team !== controlled.team && controlled.state === 'alive' && other.state === 'alive') {
          doFight(controlled, other);
        }
      }
    }

    // Check against flonk — only pick up if alive
    if (flonk) {
      const dx = pos.x - flonk.mesh.position.x;
      const dz = pos.z - flonk.mesh.position.z;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < CHAR_RADIUS + FLONK_RADIUS) {
        collisions.push(flonk.carrier ? 'flonk (held)' : 'flonk');
        if (!flonk.carrier && controlled.state === 'alive') {
          flonk.pickup(controlled);
        }
      }
    }

    // Check rivers/moats — can't walk into any river (unless carrying flonk for slamdunk)
    for (const moat of moats) {
      if (pos.z > moat.zStart && pos.z < moat.zEnd) {
        collisions.push(moat.name);
        // Skip push if slamdunk/wading has the character in the river
        if (skipRiverBlock) continue;

        // If carrying flonk into opponent's river → slamdunk handles it, don't block
        const isCarryingFlonk = flonk && flonk.carrier === controlled;
        const isOpponentRiver = moat.side !== controlled.team;
        if (isCarryingFlonk && isOpponentRiver) continue;

        // Otherwise push back to the edge the player entered from
        const distToStart = Math.abs(pos.z - moat.zStart);
        const distToEnd = Math.abs(pos.z - moat.zEnd);
        if (distToStart < distToEnd) {
          pos.z = moat.zStart;
        } else {
          pos.z = moat.zEnd;
        }
      }
    }

    // Check walls
    if (Math.abs(pos.x) > halfW - CHAR_RADIUS) collisions.push('wall-side');
    if (pos.z < -halfL + CHAR_RADIUS) collisions.push('wall-home');
    if (pos.z > halfL - CHAR_RADIUS) collisions.push('wall-away');
  });

  return {
    getCollisions: () => collisions,
    setInRiver: (v: boolean) => { skipRiverBlock = v; },
  };
}
