import { type Scene, type Mesh, FreeCamera, Vector3 } from '@babylonjs/core';
import { PITCH, CAMERA } from './pitch.constants';

export interface CameraState {
  camera: FreeCamera;
  getZoom: () => number;
  getScrollZ: () => number;
  getTilt: () => number;
  follow: (target: Mesh) => void;
}

export function createCamera(scene: Scene, canvas: HTMLCanvasElement): CameraState {
  const camHeight = 300;
  let tiltDeg = 5;

  const cam = new FreeCamera('topCam', new Vector3(0, camHeight, 0), scene);
  cam.setTarget(new Vector3(0, 0, 0));
  cam.fov = CAMERA.ZOOM_DEFAULT;

  function applyTilt() {
    const tiltRad = tiltDeg * Math.PI / 180;
    const offsetZ = -camHeight * Math.tan(tiltRad);
    cam.position.y = camHeight;
    cam.position.z = scrollZ + offsetZ;
    cam.position.x = scrollX;
    cam.rotation.x = Math.PI / 2 - tiltRad;
    cam.setTarget(new Vector3(scrollX, 0, scrollZ));
  }

  // Disable default keyboard/mouse controls — we handle them ourselves
  cam.inputs.clear();

  let scrollZ = 0;
  let scrollX = 0;
  const maxScrollZ = PITCH.LENGTH / 2;
  const maxScrollX = PITCH.WIDTH / 2;

  function applyScroll() {
    applyTilt();
  }

  applyTilt();

  // Mouse wheel → zoom via FOV
  canvas.addEventListener('wheel', (e: WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? CAMERA.ZOOM_STEP : -CAMERA.ZOOM_STEP;
    cam.fov = Math.max(CAMERA.ZOOM_MIN, Math.min(CAMERA.ZOOM_MAX, cam.fov + delta));
  }, { passive: false });

  // Arrow keys → vertical scroll
  const keysDown = new Set<string>();
  window.addEventListener('keydown', (e: KeyboardEvent) => { keysDown.add(e.key); });
  window.addEventListener('keyup', (e: KeyboardEvent) => { keysDown.delete(e.key); });

  scene.onBeforeRenderObservable.add(() => {
    if (keysDown.has('ArrowUp')) {
      scrollZ = Math.min(maxScrollZ, scrollZ + CAMERA.SCROLL_SPEED);
      applyScroll();
    }
    if (keysDown.has('ArrowDown')) {
      scrollZ = Math.max(-maxScrollZ, scrollZ - CAMERA.SCROLL_SPEED);
      applyScroll();
    }
    if (keysDown.has('ArrowLeft')) {
      scrollX = Math.max(-maxScrollX, scrollX - CAMERA.SCROLL_SPEED);
      applyScroll();
    }
    if (keysDown.has('ArrowRight')) {
      scrollX = Math.min(maxScrollX, scrollX + CAMERA.SCROLL_SPEED);
      applyScroll();
    }
    // Follow target with lerp to avoid bouncing
    if (followTarget) {
      const lerpFactor = 0.07;
      scrollX += (followTarget.position.x - scrollX) * lerpFactor;
      scrollZ += (followTarget.position.z - scrollZ) * lerpFactor;
      applyTilt();
    }

    if (keysDown.has('+') || keysDown.has('=')) {
      tiltDeg = Math.min(45, tiltDeg + 0.5);
      applyTilt();
    }
    if (keysDown.has(')') || keysDown.has('°')) {
      tiltDeg = Math.max(0, tiltDeg - 0.5);
      applyTilt();
    }
  });

  let followTarget: Mesh | null = null;

  return {
    camera: cam,
    getZoom: () => cam.fov,
    getScrollZ: () => scrollZ,
    getTilt: () => tiltDeg,
    follow: (target: Mesh) => { followTarget = target; },
  };
}
