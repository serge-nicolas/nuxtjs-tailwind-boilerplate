import type { Scene } from '@babylonjs/core';
import type { Character } from '../entities/types';
import { PITCH } from '../pitch/pitch.constants';

const MOVE_SPEED = 1.5;

export interface PlayerInput {
  enable: () => void;
  disable: () => void;
}

export function setupPlayerInput(scene: Scene, player: Character): PlayerInput {
  let enabled = false;
  const keysDown = new Set<string>();
  const halfW = PITCH.WIDTH / 2;
  const halfL = PITCH.LENGTH / 2;

  window.addEventListener('keydown', (e: KeyboardEvent) => { keysDown.add(e.key.toLowerCase()); });
  window.addEventListener('keyup', (e: KeyboardEvent) => { keysDown.delete(e.key.toLowerCase()); });

  scene.onBeforeRenderObservable.add(() => {
    if (!enabled) return;
    const mesh = player.mesh;
    if (!mesh || player.state !== 'alive') return;

    let dx = 0;
    let dz = 0;

    if (keysDown.has('z')) dz += MOVE_SPEED * player.stats.speed / 100;
    if (keysDown.has('s')) dz -= MOVE_SPEED * player.stats.speed / 100;
    if (keysDown.has('q')) dx -= MOVE_SPEED * player.stats.speed / 100;
    if (keysDown.has('d')) dx += MOVE_SPEED * player.stats.speed / 100;

    if (dx === 0 && dz === 0) return;

    mesh.position.x = Math.max(-halfW, Math.min(halfW, mesh.position.x + dx));
    mesh.position.z = Math.max(-halfL, Math.min(halfL, mesh.position.z + dz));

    // Face movement direction — clear quaternion so euler rotation works on glb clones
    if (dx !== 0 || dz !== 0) {
      mesh.rotationQuaternion = null;
      mesh.rotation.y = Math.atan2(dx, dz);
    }
  });

  return {
    enable: () => { enabled = true; },
    disable: () => { enabled = false; },
  };
}
