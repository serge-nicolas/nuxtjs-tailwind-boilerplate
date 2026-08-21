import { SceneLoader, StandardMaterial, Color3, type Scene, type Mesh, Vector3, MeshBuilder } from '@babylonjs/core';
import '@babylonjs/loaders/glTF';
import type { Character } from './types';
import type { PlayerData } from './loadPlayers';

// Cache: load each mesh file once, reuse for clones
const modelCache = new Map<string, Promise<Mesh>>();

function loadModel(scene: Scene, meshFile: string): Promise<Mesh> {
  if (!modelCache.has(meshFile)) {
    modelCache.set(meshFile, SceneLoader.ImportMeshAsync('', '/models/', meshFile, scene).then((result) => {
      const root = result.meshes[0] as Mesh;
      root.setEnabled(false);
      return root;
    }));
  }
  return modelCache.get(meshFile)!;
}

export async function createCharacter(
  scene: Scene,
  data: PlayerData,
  position: Vector3,
  scale = 8,
): Promise<Character> {
  const original = await loadModel(scene, data.mesh);

  const clone = original.clone(`char-${data.id}`, null)!;
  clone.setEnabled(true);

  clone.getChildMeshes().forEach((child) => {
    child.setEnabled(true);
    if (child.material) {
      const tinted = (child.material as StandardMaterial).clone(`mat-${data.id}-${child.name}`);
      if (tinted instanceof StandardMaterial) {
        const tint = data.team === 'home' ? new Color3(0.3, 0.4, 1.0) : new Color3(1.0, 0.3, 0.3);
        tinted.diffuseColor = Color3.Lerp(tinted.diffuseColor, tint, 0.4);
      }
      child.material = tinted;
    }
  });

  clone.position = position.clone();
  clone.position.y = 0;
  clone.scaling = new Vector3(scale, scale, scale);

  // Face attack direction: home → +Z (north), away → -Z (south)
  clone.rotationQuaternion = null;
  clone.rotation.y = data.team === 'home' ? 0 : Math.PI;

  // Shadow disc under player
  const shadow = MeshBuilder.CreateDisc(`shadow-${data.id}`, { radius: scale * 0.1, tessellation: 16 }, scene);
  shadow.rotation.x = Math.PI / 2;
  shadow.position.y = 0.08;
  shadow.parent = clone;
  const shadowMat = new StandardMaterial(`shadowMat-${data.id}`, scene);
  shadowMat.diffuseColor = data.team === 'home' ? new Color3(0.3, 0.4, 1.0) : new Color3(1.0, 0.3, 0.3);
  shadowMat.alpha = 0.3;
  shadowMat.backFaceCulling = false;
  shadow.material = shadowMat;

  return {
    id: data.id,
    name: data.name,
    race: data.species as Character['race'],
    stats: { ...data.stats },
    team: data.team,
    state: 'alive',
    mesh: clone,
  };
}
