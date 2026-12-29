import * as THREE from 'three';

/**
 * Generates a lightweight procedural studio HDR-like environment map via PMREMGenerator.
 * Creates crisp softbox reflections (cool overhead strip, violet rim panels, subtle warm gold kicker)
 * without downloading external HDRI files.
 */
export function createStudioEnvironment(renderer: THREE.WebGLRenderer): {
  envMap: THREE.Texture;
  dispose: () => void;
} {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#05020f');

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const addLightPanel = (
    color: string,
    intensity: number,
    width: number,
    height: number,
    position: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0],
  ) => {
    const geo = new THREE.PlaneGeometry(width, height);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...position);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
    geometries.push(geo);
    materials.push(mat);
  };

  // Overhead diagonal primary studio softbox (creates sweeping metallic sheen)
  addLightPanel('#fbf3fe', 3.4, 14, 3.2, [-4, 7.5, 6]);
  // Secondary crisp white specular strip on right-front
  addLightPanel('#ffffff', 2.8, 3.0, 12, [9, 2.5, 5]);
  // Signature iridescent orchid-ultraviolet rim softbox matching bg-hero & bg-ultravioleta
  addLightPanel('#c66bff', 3.6, 12, 5, [-9, -1, -6]);
  // Electric amethyst lower bounce fill
  addLightPanel('#8b18e6', 2.4, 16, 4, [0, -7, 4]);
  // Rear bright rim strip so the 180-deg back face and beveled edge catch dramatic glints
  addLightPanel('#eed9ff', 3.0, 12, 2.8, [3, 6, -8]);
  // Subtle champagne gold accent panel (enriches the EMV gold chip reflections)
  addLightPanel('#ffe6a7', 1.9, 5, 5, [-6, 3.5, 7]);

  const renderTarget = pmrem.fromScene(envScene, 0.035);

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  pmrem.dispose();

  return {
    envMap: renderTarget.texture,
    dispose: () => {
      renderTarget.dispose();
    },
  };
}
