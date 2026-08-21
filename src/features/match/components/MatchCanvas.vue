<template>
  <div class="match-container">
    <canvas ref="canvasRef" class="match-canvas" />
    <div class="debug-box">
      <div>zoom: {{ debugZoom }}</div>
      <div>scrollZ: {{ debugScrollZ }}</div>
      <div>tilt: {{ debugTilt }}°</div>
      <div>player: {{ debugPlayer }}</div>
      <div>countdown: {{ debugCountdown }}</div>
      <div>collide: {{ debugCollisions }}</div>
      <div>phase: {{ debugPhase }}</div>
      <div>action: {{ debugAction }}</div>
      <div>score: {{ debugScore }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { Engine, Scene, HemisphericLight, Vector3 } from '@babylonjs/core';
import { createPitch } from '../pitch/createPitch';
import { createCamera } from '../pitch/createCamera';
import { createCharacter } from '../entities/createCharacter';
import { loadPlayers } from '../entities/loadPlayers';
import { createFlonk } from '../entities/createFlonk';
import { setupPlayerInput } from '../systems/playerInput';
import { setupCollision } from '../systems/collision';
import { setupSlamdunk } from '../systems/slamdunk';
import { setupMatchState, type MatchPhase } from '../systems/matchState';

const canvasRef = ref<HTMLCanvasElement | null>(null);
const debugZoom = ref(0);
const debugScrollZ = ref(0);
const debugTilt = ref(0);
const debugPlayer = ref('');
const debugCountdown = ref('loading...');
const debugCollisions = ref('');
const debugAction = ref('');
const debugScore = ref('0 - 0');
const debugPhase = ref<string>('');
let engine: Engine | null = null;

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;

  engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true });
  const scene = new Scene(engine);

  // Light
  const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
  light.intensity = 1.0;

  // Camera
  const camState = createCamera(scene, canvas);

  // Pitch
  createPitch(scene);

  // Positions: 5 per team, matching triangles
  const spreadX = 320 * 0.3;
  const latZ = 20;
  const cenZ = 70;
  const defZ = latZ * 9;
  const homePositions = [
    new Vector3(0, 0, -cenZ),
    new Vector3(-spreadX, 0, -latZ),
    new Vector3(spreadX, 0, -latZ),
    new Vector3(-spreadX, 0, -defZ),
    new Vector3(spreadX, 0, -defZ),
  ];
  const awayPositions = [
    new Vector3(0, 0, cenZ),
    new Vector3(-spreadX, 0, latZ),
    new Vector3(spreadX, 0, latZ),
    new Vector3(-spreadX, 0, defZ),
    new Vector3(spreadX, 0, defZ),
  ];
  const scales = [5, 8, 8, 12, 12];

  // Load player data from CSV, spawn characters
  loadPlayers().then((playerDataList) => {
    const homePlayers = playerDataList.filter(p => p.team === 'home');
    const awayPlayers = playerDataList.filter(p => p.team === 'away');

    const allPlayerPromises = [
      ...homePlayers.map((data, i) => createCharacter(scene, data, homePositions[i]!, scales[i]!)),
      ...awayPlayers.map((data, i) => createCharacter(scene, data, awayPositions[i]!, scales[i]!)),
    ];

    return Promise.all(allPlayerPromises);
  }).then((players) => {
    // Setup controls on home center player (disabled until flonk lands)
    const homePlayer = players[0]!;
    debugPlayer.value = homePlayer.name;
    const input = setupPlayerInput(scene, homePlayer);
    camState.follow(homePlayer.mesh);

    // Create flonk + systems
    const flonkRef = createFlonk(scene);
    const collisionState = setupCollision(scene, homePlayer, players, flonkRef);

    const matchStateRef = setupMatchState(scene, flonkRef, input, (phase: MatchPhase) => {
      debugPhase.value = phase;
      if (phase === 'engaging') {
        debugCountdown.value = 'ENGAGING...';
        camState.follow(flonkRef.mesh);
      } else if (phase === 'flonking') {
        debugCountdown.value = 'FLONKING...';
        camState.follow(flonkRef.mesh);
      } else if (phase === 'playing') {
        debugCountdown.value = 'PLAY!';
        camState.follow(homePlayer.mesh);
      }
    });

    const slamdunkState = setupSlamdunk(scene, homePlayer, flonkRef, input, collisionState, matchStateRef);

    debugPhase.value = 'engaging';
    debugCountdown.value = 'ENGAGING...';

    // Update debug each frame
    scene.onBeforeRenderObservable.add(() => {
      const cols = collisionState.getCollisions();
      debugCollisions.value = cols.length > 0 ? cols.join(', ') : 'none';
      debugAction.value = slamdunkState.getStatus() || 'none';
      const s = matchStateRef.getScore();
      debugScore.value = `${s.home} - ${s.away}`;
    });
  });

  // Render loop
  engine.runRenderLoop(() => {
    scene.render();
    debugZoom.value = Math.round(camState.getZoom() * 100) / 100;
    debugScrollZ.value = Math.round(camState.getScrollZ());
    debugTilt.value = Math.round(camState.getTilt() * 10) / 10;
  });

  // Resize
  window.addEventListener('resize', () => {
    engine?.resize();
  });
});

onUnmounted(() => {
  engine?.dispose();
  engine = null;
});
</script>

<style scoped>
.match-container {
  position: relative;
  width: 100vw;
  height: 100vh;
}
.match-canvas {
  width: 100%;
  height: 100%;
  display: block;
  outline: none;
}
.debug-box {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.7);
  color: #0f0;
  font-family: monospace;
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 4px;
  pointer-events: none;
  line-height: 1.5;
}
</style>
