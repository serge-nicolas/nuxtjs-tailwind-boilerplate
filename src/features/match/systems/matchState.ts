import type { Scene } from '@babylonjs/core';
import type { Flonk } from '../entities/createFlonk';
import type { PlayerInput } from './playerInput';
import { PITCH } from '../pitch/pitch.constants';

export type MatchPhase = 'engaging' | 'flonking' | 'playing';

export interface MatchState {
  getPhase: () => MatchPhase;
  getScore: () => { home: number; away: number };
  addScore: (team: 'home' | 'away', points: number) => void;
  resetToEngaging: () => void;
}

export function setupMatchState(
  scene: Scene,
  flonk: Flonk,
  input: PlayerInput,
  onPhaseChange?: (phase: MatchPhase) => void,
): MatchState {
  let phase: MatchPhase = 'engaging';
  const score = { home: 0, away: 0 };
  const halfW = PITCH.WIDTH / 2;
  const halfL = PITCH.LENGTH / 2;

  function setPhase(p: MatchPhase) {
    if (p === phase) return;
    phase = p;
    onPhaseChange?.(p);

    if (p === 'engaging') {
      input.disable();
    } else if (p === 'flonking') {
      input.enable();
    } else if (p === 'playing') {
      input.enable();
    }
  }

  scene.onBeforeRenderObservable.add(() => {
    // engaging → flonking: when flonk lands
    if (phase === 'engaging' && flonk.landed) {
      setPhase('flonking');
    }

    // flonking → playing: when flonk is picked up (carrier set)
    if (phase === 'flonking' && flonk.carrier) {
      setPhase('playing');
    }

    // flonking: if flonk reaches a corner or goes outside → reset to engaging
    if (phase === 'flonking') {
      if (flonk.atCorner) {
        resetToEngaging();
      }
      const fx = flonk.mesh.position.x;
      const fz = flonk.mesh.position.z;
      if (Math.abs(fx) > halfW + 5 || Math.abs(fz) > halfL + 5) {
        resetToEngaging();
      }
    }

    // playing → if flonk becomes uncontrolled (dropped, no carrier) → flonking
    if (phase === 'playing' && !flonk.carrier && !flonk.controlled) {
      setPhase('flonking');
    }
  });

  function resetToEngaging() {
    flonk.throwFromRight();
    setPhase('engaging');
  }

  return {
    getPhase: () => phase,
    getScore: () => score,
    addScore: (team, points) => { score[team] += points; },
    resetToEngaging,
  };
}
