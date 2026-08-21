import { MeshBuilder, StandardMaterial, Color3, Vector3, type Scene, type Mesh } from '@babylonjs/core';
import { PITCH } from '../pitch/pitch.constants';

import type { Character } from './types';

export interface Flonk {
  mesh: Mesh;
  controlled: boolean;
  carrier: Character | null;
  landed: boolean;
  atCorner: boolean;
  pickup: (character: Character) => void;
  drop: () => void;
  throwFromRight: () => void;
}

const HOP_SPEED = 0.2; // 1 is good ?
const HOP_HEIGHT = 3;
const HOP_DURATION = 20; // frames per hop

export function createFlonk(scene: Scene): Flonk {
  const mesh = MeshBuilder.CreateSphere('flonk', { diameterX: 4, diameterY: 3, diameterZ: 6, segments: 12 }, scene);
  mesh.position = new Vector3(0, 2, 0);
  const mat = new StandardMaterial('flonkMat', scene);
  mat.diffuseColor = new Color3(0.95, 0.85, 0.1);
  mat.specularColor = new Color3(0.3, 0.3, 0.1);
  mesh.material = mat;

  const halfW = PITCH.WIDTH / 2;
  const halfL = PITCH.LENGTH / 2;



  // Start position: right side, middle of the field
  mesh.position = new Vector3(halfW + 10, 2, 0);

  const flonk: Flonk = {
    mesh,
    controlled: false,
    carrier: null,
    landed: false,
    atCorner: false,
    pickup(character: Character) {
      if (this.carrier) return; // already held
      this.carrier = character;
      this.controlled = true;
    },
    drop() {
      this.carrier = null;
      this.controlled = false;
      this.atCorner = false;
      // Reset Y to ground level and resume AI
      mesh.position.y = 2;
      phase = 'hop-to-border';
      hopFrame = 0;
      zigDir = 1;
      pickDirection();
    },
    throwFromRight() {
      this.carrier = null;
      this.controlled = false;
      this.landed = false;
      this.atCorner = false;
      mesh.position.x = halfW + 10;
      mesh.position.z = 0;
      mesh.position.y = 2;
      phase = 'thrown';
      hopFrame = 0;
    },
  };

  // AI behavior state
  type FlonkPhase = 'thrown' | 'hop-to-border' | 'go-to-corner';
  let phase: FlonkPhase = 'thrown';
  let hopFrame = 0;
  let zigDir = 1;
  let dirX = 0;
  let cornerTargetZ = 0;
  const throwSpeed = 3;

  function pickDirection() {
    dirX = mesh.position.x >= 0 ? 1 : -1;
  }

  scene.onBeforeRenderObservable.add(() => {
    // If carried, follow the carrier
    if (flonk.carrier) {
      mesh.position.x = flonk.carrier.mesh.position.x;
      mesh.position.z = flonk.carrier.mesh.position.z;
      mesh.position.y = 8; // float above carrier's head
      return;
    }

    if (flonk.controlled) return;

    if (phase === 'thrown') {
      // Straight line from right side toward center
      mesh.position.x -= throwSpeed;
      // Arc
      const distFromCenter = Math.abs(mesh.position.x);
      mesh.position.y = 2 + 4 * Math.sin((1 - distFromCenter / (halfW + 10)) * Math.PI);

      // Reached center area → start hopping
      if (mesh.position.x <= 0) {
        mesh.position.x = 0;
        mesh.position.y = 2;
        phase = 'hop-to-border';
        hopFrame = 0;
        flonk.landed = true;
        pickDirection();
      }
      return;
    }

    if (phase === 'hop-to-border') {
      hopFrame++;

      // Hop arc (Y bounce)
      const t = (hopFrame % HOP_DURATION) / HOP_DURATION;
      mesh.position.y = 2 + HOP_HEIGHT * Math.sin(t * Math.PI);

      // Move diagonally: X toward border, Z alternating ±45°
      mesh.position.x += dirX * HOP_SPEED;
      mesh.position.z += zigDir * HOP_SPEED;

      // Alternate Z direction each hop
      if (hopFrame % HOP_DURATION === 0) {
        zigDir *= -1;
      }

      // Hit side wall → go to nearest corner
      if (Math.abs(mesh.position.x) >= halfW - 2) {
        mesh.position.x = Math.sign(mesh.position.x) * (halfW - 2);
        // Pick nearest corner: same X side, nearest Z end
        cornerTargetZ = mesh.position.z >= 0 ? halfL - 2 : -halfL + 2;
        phase = 'go-to-corner';
        hopFrame = 0;
      }
    }

    if (phase === 'go-to-corner') {
      hopFrame++;

      // Hop arc
      const t = (hopFrame % HOP_DURATION) / HOP_DURATION;
      mesh.position.y = 2 + HOP_HEIGHT * Math.sin(t * Math.PI);

      // Move toward corner
      const dz = Math.sign(cornerTargetZ - mesh.position.z) * HOP_SPEED;
      mesh.position.z += dz;

      // Reached corner
      if (Math.abs(mesh.position.z - cornerTargetZ) < 2) {
        mesh.position.z = cornerTargetZ;
        flonk.atCorner = true;
      }
    }
  });

  return flonk;
}
