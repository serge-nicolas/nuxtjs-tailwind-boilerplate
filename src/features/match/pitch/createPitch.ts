import { type Scene, MeshBuilder, StandardMaterial, Color3, Vector3, Mesh, VertexData } from '@babylonjs/core';
import { PITCH, ZONES } from './pitch.constants';

function mat(scene: Scene, color: Color3, name: string): StandardMaterial {
  const m = new StandardMaterial(name, scene);
  m.diffuseColor = color;
  m.specularColor = Color3.Black();
  return m;
}

// No line between these two zones (seamless center)
const NO_LINE_BETWEEN = new Set(['middle-home/middle-away']);

export function createPitch(scene: Scene): void {
  const halfW = PITCH.WIDTH / 2;
  const halfL = PITCH.LENGTH / 2;

  // Ground (playing field)
  const ground = MeshBuilder.CreateGround('ground', { width: PITCH.WIDTH, height: PITCH.LENGTH }, scene);
  ground.material = mat(scene, new Color3(0.15, 0.35, 0.15), 'groundMat');

  // Compute zone boundaries (bottom to top = -Z to +Z)
  const zoneBounds: { name: string; zStart: number; zEnd: number }[] = [];
  let z = -halfL;
  for (const zone of ZONES) {
    zoneBounds.push({ name: zone.name, zStart: z, zEnd: z + zone.height });
    z += zone.height;
  }

  // Zone lines — draw a line at every zone boundary, except:
  // - no line at pitch edges (first start, last end)
  // - no line between middle-home and middle-away
  const lineMat = mat(scene, new Color3(0.9, 0.9, 0.9), 'lineMat');
  for (let i = 0; i < zoneBounds.length - 1; i++) {
    const curr = zoneBounds[i]!;
    const next = zoneBounds[i + 1]!;
    const key = `${curr.name}/${next.name}`;
    if (NO_LINE_BETWEEN.has(key)) continue;
    // Skip lines at moat boundaries — moats are visually distinct already
    if (curr.name.startsWith('moat') || next.name.startsWith('moat')) continue;
    if (curr.name.startsWith('score') || next.name.startsWith('score')) continue;

    const line = MeshBuilder.CreateBox(`zoneLine-${i}`, { width: PITCH.WIDTH, height: 0.3, depth: 0.5 }, scene);
    line.position = new Vector3(0, 0.15, curr.zEnd);
    line.material = lineMat;
  }

  // Defence zone lines — between defence and middle on each side
  for (let i = 0; i < zoneBounds.length - 1; i++) {
    const curr = zoneBounds[i]!;
    const next = zoneBounds[i + 1]!;
    if (
      (curr.name === 'defence-home' && next.name === 'middle-home') ||
      (curr.name === 'middle-away' && next.name === 'defence-away')
    ) {
      const line = MeshBuilder.CreateBox(`defLine-${i}`, { width: PITCH.WIDTH, height: 0.3, depth: 0.5 }, scene);
      line.position = new Vector3(0, 0.15, curr.zEnd);
      line.material = lineMat;
    }
  }

  // Walls (4 sides)
  const wallMat = mat(scene, new Color3(0.6, 0.4, 0.4), 'wallMat');
  const walls = [
    { w: PITCH.WIDTH + PITCH.WALL_THICKNESS * 2, d: PITCH.WALL_THICKNESS, x: 0, z: -halfL - PITCH.WALL_THICKNESS / 2 },
    { w: PITCH.WIDTH + PITCH.WALL_THICKNESS * 2, d: PITCH.WALL_THICKNESS, x: 0, z: halfL + PITCH.WALL_THICKNESS / 2 },
    { w: PITCH.WALL_THICKNESS, d: PITCH.LENGTH, x: -halfW - PITCH.WALL_THICKNESS / 2, z: 0 },
    { w: PITCH.WALL_THICKNESS, d: PITCH.LENGTH, x: halfW + PITCH.WALL_THICKNESS / 2, z: 0 },
  ];
  walls.forEach((def, i) => {
    const wall = MeshBuilder.CreateBox(`wall-${i}`, { width: def.w, height: PITCH.WALL_HEIGHT, depth: def.d }, scene);
    wall.position = new Vector3(def.x, PITCH.WALL_HEIGHT / 2, def.z);
    wall.material = wallMat;
  });

  // --- Moats (rivers) — bright blue, full width ---
  // Use CreatePlane (vertical by default, rotated flat) to avoid z-fighting with ground
  const riverMat = mat(scene, new Color3(0.1, 0.4, 0.9), 'riverMat');
  riverMat.backFaceCulling = false;
  const moatHome = zoneBounds.find(b => b.name === 'moat-home')!;
  const moatAway = zoneBounds.find(b => b.name === 'moat-away')!;

  const riverHomeMesh = MeshBuilder.CreatePlane('riverHome', { width: PITCH.WIDTH, height: PITCH.MOAT_WIDTH }, scene);
  riverHomeMesh.rotation.x = Math.PI / 2;
  riverHomeMesh.position = new Vector3(0, 0.1, (moatHome.zStart + moatHome.zEnd) / 2);
  riverHomeMesh.material = riverMat;

  const riverAwayMesh = MeshBuilder.CreatePlane('riverAway', { width: PITCH.WIDTH, height: PITCH.MOAT_WIDTH }, scene);
  riverAwayMesh.rotation.x = Math.PI / 2;
  riverAwayMesh.position = new Vector3(0, 0.1, (moatAway.zStart + moatAway.zEnd) / 2);
  riverAwayMesh.material = riverMat;

  // --- Plotts (large disc at bottom/top center of score zones) ---
  const plottMat = mat(scene, new Color3(0.7, 0.2, 0.1), 'plottMat');
  const ringMat = mat(scene, new Color3(0.9, 0.8, 0.2), 'ringMat');

  const scoreHome = zoneBounds.find(b => b.name === 'score-home')!;
  const scoreAway = zoneBounds.find(b => b.name === 'score-away')!;

  // Home plott — centered in score-home zone
  const plottHomeZ = (scoreHome.zStart + scoreHome.zEnd) / 2;
  const plottHome = MeshBuilder.CreateDisc('plottHome', { radius: PITCH.PLOTT_RADIUS, tessellation: 32 }, scene);
  plottHome.rotation.x = Math.PI / 2;
  plottHome.position = new Vector3(0, 0.06, plottHomeZ);
  plottHome.material = plottMat;

  const ringHome = MeshBuilder.CreateTorus('ringHome', { diameter: PITCH.PLOTT_RADIUS * 2, thickness: 0.8, tessellation: 32 }, scene);
  ringHome.position = new Vector3(0, 0.3, plottHomeZ);
  ringHome.material = ringMat;

  // Away plott — centered in score-away zone
  const plottAwayZ = (scoreAway.zStart + scoreAway.zEnd) / 2;
  const plottAway = MeshBuilder.CreateDisc('plottAway', { radius: PITCH.PLOTT_RADIUS, tessellation: 32 }, scene);
  plottAway.rotation.x = Math.PI / 2;
  plottAway.position = new Vector3(0, 0.06, plottAwayZ);
  plottAway.material = plottMat;

  const ringAway = MeshBuilder.CreateTorus('ringAway', { diameter: PITCH.PLOTT_RADIUS * 2, thickness: 0.8, tessellation: 32 }, scene);
  ringAway.position = new Vector3(0, 0.3, plottAwayZ);
  ringAway.material = ringMat;

  // --- 6 triangular position markers (3 per half, chevron arrows) ---
  const triMat = mat(scene, new Color3(0.6, 0.8, 0.6), 'triMat');
  triMat.backFaceCulling = false;
  const triSize = 12;

  function createTriangle(name: string, x: number, z: number, pointUp: boolean): void {
    const mesh = new Mesh(name, scene);
    const dir = pointUp ? 1 : -1;
    const positions = [
      -triSize / 2, 0, 0,                          // left
       triSize / 2, 0, 0,                           // right
       0,           0, dir * triSize * 0.8,          // tip
    ];
    const indices = pointUp ? [0, 1, 2] : [0, 2, 1];
    const normals = [0, 1, 0, 0, 1, 0, 0, 1, 0];
    const vertexData = new VertexData();
    vertexData.positions = positions;
    vertexData.indices = indices;
    vertexData.normals = normals;
    vertexData.applyToMesh(mesh);
    mesh.position = new Vector3(x, 0.12, z);
    mesh.material = triMat;
  }

  // 6 triangles around the center of the pitch (middle zones)
  // Layout from screenshot:
  //   away lateral L    away lateral R     ← spread, closer to center line
  //        away center                     ← center, further from center line
  //        home center                     ← center, further from center line
  //   home lateral L    home lateral R     ← spread, closer to center line
  const spreadX = PITCH.WIDTH * 0.3;

  // Laterals sit close to center line, centers sit closer to defence lines
  const lateralOffZ = 20;  // distance from center line for lateral pair
  const centerOffZ = 70;   // distance from center line for center triangle

  // Home (pointing +Z)
  createTriangle('triHomeDL', -spreadX, -lateralOffZ*9, true);
  createTriangle('triHomeRL', spreadX, -lateralOffZ*9, true);
  createTriangle('triHomeL', -spreadX, -lateralOffZ, true);
  createTriangle('triHomeR',  spreadX, -lateralOffZ, true);
  createTriangle('triHomeC',  0,       -centerOffZ,  true);

  // Away (pointing -Z)
  createTriangle('triAwayDL', -spreadX,  lateralOffZ*9, false);
  createTriangle('triAwayRL', spreadX,  lateralOffZ*9, false);
  createTriangle('triAwayL', -spreadX,  lateralOffZ, false);
  createTriangle('triAwayR',  spreadX,  lateralOffZ, false);
  createTriangle('triAwayC',  0,        centerOffZ,  false);
}
