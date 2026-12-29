import * as THREE from 'three';

/** ISO/IEC 7810 ID-1 physical proportions scaled cleanly (85.60mm x 53.98mm, r=3.18mm) */
export const CARD_DIMENSIONS = {
  width: 3.424,
  height: 2.159,
  radius: 0.132,
  coreDepth: 0.036,
  bevelThickness: 0.009,
  bevelSize: 0.009,
  halfTotalZ: 0.036 / 2 + 0.009, // 0.027
};

export interface MetallicCardRig {
  root: THREE.Group;
  coreGroup: THREE.Group;
  innerCircuitGroup: THREE.Group;
  innerCircuitMat: THREE.MeshPhysicalMaterial;
  frontPlateGroup: THREE.Group;
  backShellGroup: THREE.Group;
  backStripe: THREE.Mesh;
  chipGroup: THREE.Group;
  contactlessMesh: THREE.Mesh;
  nuLogoMesh: THREE.Mesh;
  mastercardMesh: THREE.Mesh;
  slabOutlines: THREE.LineLoop[];
  assembledPos: {
    chip: [number, number, number];
    contactless: [number, number, number];
    nuLogo: [number, number, number];
    mastercard: [number, number, number];
    backStripe: [number, number, number];
  };
  assembledZ: {
    frontPlate: number;
    backPlate: number;
    backStripe: number;
    chip: number;
    contactless: number;
    nuLogo: number;
    mastercard: number;
  };
  dispose: () => void;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new THREE.Shape();

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

function normalizePlateUVs(
  geometry: THREE.BufferGeometry,
  width: number,
  height: number,
  inset = 0.016,
) {
  const pos = geometry.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  const span = 1 - inset * 2;

  for (let i = 0; i < pos.count; i++) {
    const u = ((pos.getX(i) + width / 2) / width) * span + inset;
    const v = ((pos.getY(i) + height / 2) / height) * span + inset;
    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const lum = 114 + Math.floor(Math.random() * 30);
      ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
      ctx.fillRect(0, y, 512, 1);
      if (y % 3 === 0) {
        ctx.fillStyle = `rgba(255,255,255,${(Math.random() * 0.055).toFixed(3)})`;
        ctx.fillRect(Math.random() * 140, y, 220 + Math.random() * 260, 1);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  return tex;
}

/**
 * High-contrast internal hardware PCB + concentric NFC antenna coil slab
 * clearly showing the card's interior engineering when rotated sideways.
 */
function createNfcCircuitTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 646;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 1024, 646);

    // Rich dark translucent sapphire-violet PCB substrate
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 646);
    bgGrad.addColorStop(0, 'rgba(38, 10, 74, 0.94)');
    bgGrad.addColorStop(0.5, 'rgba(66, 18, 128, 0.9)');
    bgGrad.addColorStop(1, 'rgba(112, 26, 188, 0.94)');
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.roundRect(4, 4, 1016, 638, 42);
    ctx.fill();

    // Luminous neon-lavender outer rim
    ctx.strokeStyle = 'rgba(233, 213, 255, 0.78)';
    ctx.lineWidth = 4;
    ctx.stroke();

    // 7 razor-sharp luminous concentric NFC antenna coil loops
    for (let i = 0; i < 7; i++) {
      const pad = 26 + i * 14;
      const r = Math.max(12, 38 - i * 4);
      ctx.strokeStyle =
        i % 2 === 0 ? 'rgba(243, 232, 255, 0.92)' : 'rgba(216, 150, 255, 0.68)';
      ctx.lineWidth = i === 0 ? 3.2 : 2.6;
      ctx.beginPath();
      ctx.roundRect(pad, pad, 1024 - pad * 2, 646 - pad * 2, r);
      ctx.stroke();
    }

    // Glowing internal EMV chip processor socket aligned directly behind the gold chip
    const padX = 110;
    const padY = 224;
    const padW = 112;
    const padH = 118;

    ctx.save();
    ctx.shadowColor = 'rgba(240, 171, 252, 0.95)';
    ctx.shadowBlur = 24;
    ctx.fillStyle = 'rgba(245, 224, 255, 0.96)';
    ctx.beginPath();
    ctx.roundRect(padX, padY, padW, padH, 12);
    ctx.fill();
    ctx.restore();

    // Gold-tinted internal circuit pins inside the EMV processor block
    ctx.strokeStyle = 'rgba(234, 179, 8, 0.9)';
    ctx.lineWidth = 2.6;
    ctx.strokeRect(padX + 16, padY + 18, padW - 32, padH - 36);

    // Precision glowing data bus traces routing across the interior board
    ctx.strokeStyle = 'rgba(245, 208, 254, 0.86)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(padX + padW, padY + 28);
    ctx.lineTo(390, padY + 28);
    ctx.lineTo(445, padY - 38);
    ctx.lineTo(895, padY - 38);

    ctx.moveTo(padX + padW, padY + 60);
    ctx.lineTo(540, padY + 60);
    ctx.lineTo(595, padY + 112);
    ctx.lineTo(895, padY + 112);

    ctx.moveTo(padX + padW, padY + 92);
    ctx.lineTo(420, padY + 92);
    ctx.lineTo(475, padY + 168);
    ctx.lineTo(845, padY + 168);
    ctx.stroke();

    // Glowing solder nodes along the interior bus
    const nodes: [number, number][] = [
      [390, padY + 28],
      [445, padY - 38],
      [540, padY + 60],
      [595, padY + 112],
      [475, padY + 168],
      [845, padY + 168],
    ];
    ctx.fillStyle = '#fde047';
    for (const [nx, ny] of nodes) {
      ctx.beginPath();
      ctx.arc(nx, ny, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMetallicCard(maxAnisotropy: number): MetallicCardRig {
  const { width: W, height: H, radius: R, coreDepth, bevelThickness, bevelSize, halfTotalZ } =
    CARD_DIMENSIONS;

  const root = new THREE.Group();
  const coreGroup = new THREE.Group();
  const innerCircuitGroup = new THREE.Group();
  const frontPlateGroup = new THREE.Group();
  const backShellGroup = new THREE.Group();

  root.add(coreGroup, innerCircuitGroup, frontPlateGroup, backShellGroup);

  const loader = new THREE.TextureLoader();
  const textures: THREE.Texture[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const loadTex = (url: string, isSRGB = true) => {
    const tex = loader.load(url);
    if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(maxAnisotropy, 8);
    tex.generateMipmaps = true;
    textures.push(tex);
    return tex;
  };

  const baseTex = loadTex('/assets/card/card-base.jpg');
  const backTex = loadTex('/assets/card/card-back.jpg');
  const chipTex = loadTex('/assets/card/chip-gold.png');
  const contactlessTex = loadTex('/assets/card/contactless.png');
  const nuLogoTex = loadTex('/assets/card/nu-logo.png');
  const mastercardTex = loadTex('/assets/card/mastercard.png');
  const stripeTex = loadTex('/assets/card/magnetic-stripe.png');

  const brushedTex = createBrushedMetalTexture();
  brushedTex.anisotropy = Math.min(maxAnisotropy, 4);
  textures.push(brushedTex);

  const nfcTex = createNfcCircuitTexture();
  nfcTex.anisotropy = Math.min(maxAnisotropy, 8);
  textures.push(nfcTex);

  // 1. Luminous Neon-Purple Metallic Card Chassis
  const coreShape = createRoundedRectShape(
    W - bevelSize * 2,
    H - bevelSize * 2,
    R - bevelSize,
  );
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: coreDepth,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize,
    bevelThickness,
    curveSegments: 36,
  });
  coreGeo.translate(0, 0, -coreDepth / 2);
  coreGeo.computeVertexNormals();
  geometries.push(coreGeo);

  const coreFaceMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#4a088a'),
    emissive: new THREE.Color('#3b0764'),
    emissiveIntensity: 0.35,
    metalness: 0.86,
    roughness: 0.24,
    roughnessMap: brushedTex,
    envMapIntensity: 1.6,
  });
  const coreRimMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e879f9'),
    emissive: new THREE.Color('#a855f7'),
    emissiveIntensity: 0.65,
    metalness: 0.96,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 2.4,
  });
  materials.push(coreFaceMat, coreRimMat);

  const coreMesh = new THREE.Mesh(coreGeo, [coreFaceMat, coreRimMat]);
  coreGroup.add(coreMesh);

  // Shared rounded plate geometry + luminous slab outline helper
  const plateW = W - bevelSize * 1.4;
  const plateH = H - bevelSize * 1.4;
  const plateR = R - bevelSize * 0.7;
  const plateShape = createRoundedRectShape(plateW, plateH, plateR);

  const outlinePoints = plateShape.getPoints(64).map((p) => new THREE.Vector3(p.x, p.y, 0));
  const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePoints);
  geometries.push(outlineGeo);

  const slabOutlines: THREE.LineLoop[] = [];
  const createSlabOutline = (hex: string, zPos: number) => {
    const mat = new THREE.LineBasicMaterial({
      color: new THREE.Color(hex),
      transparent: true,
      opacity: 0,
    });
    materials.push(mat);
    const loop = new THREE.LineLoop(outlineGeo, mat);
    loop.position.z = zPos;
    slabOutlines.push(loop);
    return loop;
  };

  // 2. Middle Translucent NFC Antenna Coil Slab (card interior!)
  const innerGeo = new THREE.ShapeGeometry(plateShape, 36);
  normalizePlateUVs(innerGeo, plateW, plateH, 0.004);
  geometries.push(innerGeo);

  const innerCircuitMat = new THREE.MeshPhysicalMaterial({
    map: nfcTex,
    transparent: true,
    opacity: 0,
    metalness: 0.18,
    roughness: 0.2,
    clearcoat: 0.8,
    emissive: new THREE.Color('#9333ea'),
    emissiveIntensity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  materials.push(innerCircuitMat);

  const innerCircuitMesh = new THREE.Mesh(innerGeo, innerCircuitMat);
  innerCircuitGroup.add(innerCircuitMesh);
  innerCircuitGroup.add(createSlabOutline('#f0abfc', 0.004));
  innerCircuitGroup.visible = false;

  // 3. Front Neon-Purple Brushed Metallic Surface Slab
  const frontPlateGeo = new THREE.ShapeGeometry(plateShape, 36);
  normalizePlateUVs(frontPlateGeo, plateW, plateH, 0.018);
  geometries.push(frontPlateGeo);

  const frontPlateMat = new THREE.MeshPhysicalMaterial({
    map: baseTex,
    color: new THREE.Color('#f5d0fe'),
    emissive: new THREE.Color('#7e12d6'),
    emissiveIntensity: 0.28,
    bumpMap: brushedTex,
    bumpScale: 0.0032,
    roughnessMap: brushedTex,
    metalness: 0.62,
    roughness: 0.24,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.75,
    side: THREE.DoubleSide,
  });
  materials.push(frontPlateMat);

  const frontPlate = new THREE.Mesh(frontPlateGeo, frontPlateMat);
  const frontZ = halfTotalZ + 0.0014;
  frontPlate.position.z = frontZ;
  frontPlateGroup.add(frontPlate);
  frontPlateGroup.add(createSlabOutline('#e879f9', frontZ + 0.002));

  // 4. Back Metallic Shell (real card-back.jpg outward + dark brushed interior)
  const backPlateGeo = new THREE.ShapeGeometry(plateShape, 36);
  normalizePlateUVs(backPlateGeo, plateW, plateH, 0.018);
  geometries.push(backPlateGeo);

  const backPlateMat = new THREE.MeshPhysicalMaterial({
    map: backTex,
    color: new THREE.Color('#f3d5ff'),
    emissive: new THREE.Color('#6c0fc4'),
    emissiveIntensity: 0.24,
    bumpMap: brushedTex,
    bumpScale: 0.003,
    roughnessMap: brushedTex,
    metalness: 0.6,
    roughness: 0.26,
    clearcoat: 0.72,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.6,
  });
  materials.push(backPlateMat);

  const backPlate = new THREE.Mesh(backPlateGeo, backPlateMat);
  const backZ = -(halfTotalZ + 0.0014);
  backPlate.rotation.y = Math.PI;
  backPlate.position.z = backZ;
  backShellGroup.add(backPlate);

  const backInnerGeo = new THREE.ShapeGeometry(plateShape, 32);
  geometries.push(backInnerGeo);
  const backInnerMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#2c104c'),
    emissive: new THREE.Color('#3b0764'),
    emissiveIntensity: 0.35,
    metalness: 0.72,
    roughness: 0.32,
    envMapIntensity: 1.25,
  });
  materials.push(backInnerMat);
  const backInnerMesh = new THREE.Mesh(backInnerGeo, backInnerMat);
  backInnerMesh.position.z = backZ + 0.0025;
  backShellGroup.add(backInnerMesh);
  backShellGroup.add(createSlabOutline('#a855f7', backZ + 0.004));

  // 4b. Dedicated Rear Magnetic Stripe Layer
  const stripeW = plateW * 0.992;
  const stripeH = H * 0.172;
  const stripeGeo = new THREE.PlaneGeometry(stripeW, stripeH);
  geometries.push(stripeGeo);

  const stripeMat = new THREE.MeshPhysicalMaterial({
    map: stripeTex,
    color: new THREE.Color('#ffffff'),
    metalness: 0.42,
    roughness: 0.24,
    clearcoat: 0.7,
    clearcoatRoughness: 0.14,
    transparent: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  materials.push(stripeMat);

  const backStripe = new THREE.Mesh(stripeGeo, stripeMat);
  const backStripeY = (0.5 - 0.207) * H;
  const backStripeZ = -(halfTotalZ + 0.0034);
  backStripe.rotation.y = Math.PI;
  backStripe.position.set(0, backStripeY, backStripeZ);
  backShellGroup.add(backStripe);

  const toCardXY = (cx: number, cy: number): [number, number] => [
    (cx - 0.5) * W,
    (0.5 - cy) * H,
  ];

  // 5. Real 3D Gold EMV Chip (bold brushed gold relief)
  const chipW = 0.1402 * W;
  const chipH = 0.1805 * H;
  const chipR = Math.min(chipW, chipH) * 0.16;
  const chipDepth = 0.009;

  const chipGroup = new THREE.Group();
  const [chipX, chipY] = toCardXY(0.1595, 0.4417);
  const chipZ = frontZ + 0.0014;
  chipGroup.position.set(chipX, chipY, chipZ);

  const chipBodyShape = createRoundedRectShape(chipW - 0.004, chipH - 0.004, chipR);
  const chipBodyGeo = new THREE.ExtrudeGeometry(chipBodyShape, {
    depth: chipDepth,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geometries.push(chipBodyGeo);

  const chipSideMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#eab308'),
    emissive: new THREE.Color('#713f12'),
    emissiveIntensity: 0.25,
    metalness: 0.96,
    roughness: 0.18,
    clearcoat: 0.65,
    envMapIntensity: 2.1,
  });
  materials.push(chipSideMat);

  const chipBodyMesh = new THREE.Mesh(chipBodyGeo, chipSideMat);
  chipGroup.add(chipBodyMesh);

  const chipCapGeo = new THREE.PlaneGeometry(chipW, chipH);
  geometries.push(chipCapGeo);

  const chipCapMat = new THREE.MeshPhysicalMaterial({
    map: chipTex,
    color: new THREE.Color('#fff1c2'),
    emissive: new THREE.Color('#854d0e'),
    emissiveIntensity: 0.34,
    bumpMap: chipTex,
    bumpScale: 0.008,
    metalness: 0.82,
    roughness: 0.22,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    transparent: true,
    alphaTest: 0.08,
    envMapIntensity: 2.35,
  });
  materials.push(chipCapMat);

  const chipCapMesh = new THREE.Mesh(chipCapGeo, chipCapMat);
  chipCapMesh.position.z = chipDepth + 0.0035;
  chipGroup.add(chipCapMesh);
  frontPlateGroup.add(chipGroup);

  // 6. Contactless NFC Waves
  const contactlessGeo = new THREE.PlaneGeometry(0.056 * W, 0.114 * H);
  geometries.push(contactlessGeo);

  const contactlessMat = new THREE.MeshPhysicalMaterial({
    map: contactlessTex,
    color: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#f5d0fe'),
    emissiveIntensity: 0.38,
    metalness: 0.2,
    roughness: 0.2,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  materials.push(contactlessMat);

  const contactlessMesh = new THREE.Mesh(contactlessGeo, contactlessMat);
  const [nfcX, nfcY] = toCardXY(0.2813, 0.4409);
  const contactlessZ = frontZ + 0.0038;
  contactlessMesh.position.set(nfcX, nfcY, contactlessZ);
  frontPlateGroup.add(contactlessMesh);

  // 7. Nu Monogram Logo
  const nuLogoGeo = new THREE.PlaneGeometry(0.174 * W, 0.144 * H);
  geometries.push(nuLogoGeo);

  const nuLogoMat = new THREE.MeshPhysicalMaterial({
    map: nuLogoTex,
    color: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#ffffff'),
    emissiveIntensity: 0.28,
    metalness: 0.2,
    roughness: 0.16,
    clearcoat: 0.8,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  materials.push(nuLogoMat);

  const nuLogoMesh = new THREE.Mesh(nuLogoGeo, nuLogoMat);
  const [nuX, nuY] = toCardXY(0.8524, 0.2005);
  const nuLogoZ = frontZ + 0.004;
  nuLogoMesh.position.set(nuX, nuY, nuLogoZ);
  frontPlateGroup.add(nuLogoMesh);

  // 8. Mastercard Seal
  const mastercardGeo = new THREE.PlaneGeometry(0.184 * W, 0.187 * H);
  geometries.push(mastercardGeo);

  const mastercardMat = new THREE.MeshPhysicalMaterial({
    map: mastercardTex,
    emissive: new THREE.Color('#451a03'),
    emissiveIntensity: 0.12,
    metalness: 0.1,
    roughness: 0.18,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  materials.push(mastercardMat);

  const mastercardMesh = new THREE.Mesh(mastercardGeo, mastercardMat);
  const [mcX, mcY] = toCardXY(0.8623, 0.8099);
  const mastercardZ = frontZ + 0.0042;
  mastercardMesh.position.set(mcX, mcY, mastercardZ);
  frontPlateGroup.add(mastercardMesh);

  return {
    root,
    coreGroup,
    innerCircuitGroup,
    innerCircuitMat,
    frontPlateGroup,
    backShellGroup,
    backStripe,
    chipGroup,
    contactlessMesh,
    nuLogoMesh,
    mastercardMesh,
    slabOutlines,
    assembledPos: {
      chip: [chipX, chipY, chipZ],
      contactless: [nfcX, nfcY, contactlessZ],
      nuLogo: [nuX, nuY, nuLogoZ],
      mastercard: [mcX, mcY, mastercardZ],
      backStripe: [0, backStripeY, backStripeZ],
    },
    assembledZ: {
      frontPlate: frontZ,
      backPlate: backZ,
      backStripe: backStripeZ,
      chip: chipZ,
      contactless: contactlessZ,
      nuLogo: nuLogoZ,
      mastercard: mastercardZ,
    },
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
