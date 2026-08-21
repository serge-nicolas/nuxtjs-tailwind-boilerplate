import type { Scene } from '@babylonjs/core';
import type { Character } from '../entities/types';
import type { Flonk } from '../entities/createFlonk';
import type { PlayerInput } from './playerInput';
import type { CollisionState } from './collision';
import type { MatchState } from './matchState';
import { PITCH, ZONES } from '../pitch/pitch.constants';

const JUMP_HEIGHT = 15;
const WADE_SPEED = 0.1;
const THROW_FRAMES = 35;
const PLOTT_HIT_RADIUS = 12; // how close to the ring center counts as a goal

export interface SlamdunkState {
  getStatus: () => string;
}

export function setupSlamdunk(
  scene: Scene,
  controlled: Character,
  flonk: Flonk,
  input: PlayerInput,
  collision: CollisionState,
  matchState: MatchState,
): SlamdunkState {
  const halfL = PITCH.LENGTH / 2;
  const halfW = PITCH.WIDTH / 2;

  // Precompute moat and plott Z positions
  const moats: { side: 'home' | 'away'; zStart: number; zEnd: number }[] = [];
  const plotts: { side: 'home' | 'away'; z: number }[] = [];
  let z = -halfL;
  for (const zone of ZONES) {
    if (zone.name === 'moat-home') moats.push({ side: 'home', zStart: z, zEnd: z + zone.height });
    if (zone.name === 'moat-away') moats.push({ side: 'away', zStart: z, zEnd: z + zone.height });
    if (zone.name === 'score-home') plotts.push({ side: 'home', z: z + zone.height / 2 });
    if (zone.name === 'score-away') plotts.push({ side: 'away', z: z + zone.height / 2 });
    z += zone.height;
  }

  type Phase = 'idle' | 'jumping' | 'landing' | 'throwing' | 'falling' | 'wading';
  let phase: Phase = 'idle';
  let status = '';
  let frame = 0;
  let jumpStartX = 0;
  let jumpStartZ = 0;
  let jumpTargetX = 0;
  let jumpTargetZ = 0; // other side of river (score zone)
  let targetPlottZ = 0;
  let throwStartX = 0;
  let throwStartZ = 0;
  let currentMoat: (typeof moats)[number] | null = null;
  let wadeExitZ = 0;


  // Mashing detection
  let lastMashKey = '';
  let mashMomentum = 0;

  window.addEventListener('keydown', (e: KeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (phase === 'wading' && (k === 'q' || k === 'd')) {
      if (k !== lastMashKey) {
        mashMomentum = Math.min(mashMomentum + WADE_SPEED * ((flonk.carrier?.stats.speed as NonNullable<number>) / 100), 2);
        lastMashKey = k;
      }
    }
  });

  scene.onBeforeRenderObservable.add(() => {
    const pos = controlled.mesh.position;

    // --- IDLE: detect river entry while carrying flonk ---
    if (phase === 'idle' && flonk.carrier === controlled) {
      for (const moat of moats) {
        if (moat.side === controlled.team) continue;
        if (pos.z > moat.zStart && pos.z < moat.zEnd) {
          const angle = controlled.mesh.rotation.y;
          const dirX = Math.sin(angle);
          const dirZ = Math.cos(angle);

          jumpStartX = pos.x;
          jumpStartZ = pos.z;

          // Land on the OTHER side of the river (score zone)
          jumpTargetZ = controlled.team === 'home' ? moat.zEnd + 10 : moat.zStart - 10;
          const distZ = Math.abs(jumpTargetZ - pos.z);
          jumpTargetX = pos.x + (dirX / Math.abs(dirZ || 0.01)) * distZ;
          jumpTargetX = Math.max(-halfW + 5, Math.min(halfW - 5, jumpTargetX));

          const plott = plotts.find(p => p.side === moat.side);
          targetPlottZ = plott ? plott.z : jumpTargetZ;

          currentMoat = moat;
          // Wade exit: back toward own side
          wadeExitZ = controlled.team === 'home' ? moat.zStart : moat.zEnd;

          phase = 'jumping';
          frame = 0;
          input.disable();
          collision.setInRiver(true);
          status = 'JUMPING!';

          // Detach carrier but keep flonk controlled (slamdunk manages it)
          flonk.carrier = null;
          //flonk.controlled = true;
          break;
        }
      }
    }

    // --- JUMPING: arc over the river, land in score zone ---
    if (phase === 'jumping') {
      frame++;
      const totalDist = Math.abs(jumpTargetZ - jumpStartZ);
      const totalFrames = Math.max(totalDist / 2.5, 10);
      const t = Math.min(frame / totalFrames, 1);

      pos.x = jumpStartX + (jumpTargetX - jumpStartX) * t;
      pos.z = jumpStartZ + (jumpTargetZ - jumpStartZ) * t;
      pos.y = JUMP_HEIGHT * Math.sin(t * Math.PI);

      // Flonk follows character during jump
      flonk.mesh.position.x = pos.x;
      flonk.mesh.position.z = pos.z;
      flonk.mesh.position.y = pos.y + 5;


      if (t >= 1) {
        // Character reached other side → throw flonk toward plott, character falls back
        pos.y = 0;

        // Remember throw origin for flonk arc
        throwStartX = pos.x;
        throwStartZ = pos.z;

        // Character falls into river at the top edge (near score zone)
        if (currentMoat) {
          const riverTopZ = controlled.team === 'home' ? currentMoat.zEnd : currentMoat.zStart;
          pos.z = riverTopZ;
          pos.x = jumpTargetX;
        }

        phase = 'throwing';
        frame = 0;
        status = 'THROWING!';
      }
    }

    // --- THROWING: flonk arc toward plott + character sinking simultaneously ---
    if (phase === 'throwing') {
      frame++;
      const t = Math.min(frame / THROW_FRAMES, 1);

      // Flonk arc toward plott center
      flonk.mesh.position.x = throwStartX + (0 - throwStartX) * t;
      flonk.mesh.position.z = throwStartZ + (targetPlottZ - throwStartZ) * t;
      flonk.mesh.position.y = 2 + 14 * Math.sin(t * Math.PI);

      // Character sinking in river simultaneously
      pos.y = -3 * Math.sin(t * Math.PI * 0.5);

      if (t >= 1) {
        pos.y = 0;

        // Check if flonk landed in the ring
        const dx = flonk.mesh.position.x - 0;
        const dz = flonk.mesh.position.z - targetPlottZ;
        const dist = Math.sqrt(dx * dx + dz * dz);

        if (dist < PLOTT_HIT_RADIUS) {
          // GOAL! Flonk stays in the ring
          flonk.mesh.position.x = 0;
          flonk.mesh.position.z = targetPlottZ;
          flonk.mesh.position.y = 2;
          flonk.controlled = true; // stays put, no AI
          matchState.addScore(controlled.team, 2);
          status = 'GOAL! — mash Q/D!';
        } else {
          // MISS! Flonk released, AI takes over
          flonk.drop();
          status = 'MISS! — mash Q/D!';
        }

        phase = 'wading';
        mashMomentum = 0;
        lastMashKey = '';
      }
    }

    // --- WADING: mash left/right to wade out ---
    if (phase === 'wading') {
      mashMomentum *= 0.97;

      const dirToExit = Math.sign(wadeExitZ - pos.z);
      pos.z += dirToExit * mashMomentum;

      if (currentMoat) {
        pos.z = Math.max(currentMoat.zStart, Math.min(currentMoat.zEnd, pos.z));
      }

      if (Math.abs(pos.z - wadeExitZ) < 2) {
        pos.z = wadeExitZ;
        pos.y = 0;
        collision.setInRiver(false);
        const s = matchState.getScore();
        status = `SCORE ${s.home} - ${s.away}`;
        phase = 'idle';

        setTimeout(() => {
          matchState.resetToEngaging();
          status = '';
          // AGENT: don't change delay
        }, 1000);
      }
    }
  });

  return {
    getStatus: () => status,
  };
}
