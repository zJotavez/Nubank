import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CARD_DIMENSIONS, createMetallicCard } from '../three/createMetallicCard';
import { createStudioEnvironment } from '../three/createStudioEnvironment';
import type { CalloutAnchorMap, HeroSceneState } from '../types/hero';
import { prefersReducedMotion } from '../utils/webgl';

interface CardScene3DProps {
  stateRef: React.MutableRefObject<HeroSceneState>;
  onContextLost: () => void;
  onCalloutsUpdate: (anchors: CalloutAnchorMap, opacity: number) => void;
}

const ECHO_COUNT = 5;
const HISTORY_LENGTH = 36;

interface CardTransformSample {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
}

function createEchoRoundedShape(width: number, height: number, radius: number): THREE.Shape {
  const x = -width / 2;
  const y = -height / 2;
  const s = new THREE.Shape();
  s.moveTo(x + radius, y);
  s.lineTo(x + width - radius, y);
  s.quadraticCurveTo(x + width, y, x + width, y + radius);
  s.lineTo(x + width, y + height - radius);
  s.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  s.lineTo(x + radius, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - radius);
  s.lineTo(x, y + radius);
  s.quadraticCurveTo(x, y, x + radius, y);
  return s;
}

export function CardScene3D({
  stateRef,
  onContextLost,
  onCalloutsUpdate,
}: CardScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = prefersReducedMotion();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onContextLost();
      return;
    }

    const isMobileViewport = () => container.clientWidth < 768;
    const getCappedDpr = () => Math.min(window.devicePixelRatio || 1, isMobileViewport() ? 1.5 : 2);

    renderer.setPixelRatio(getCappedDpr());
    renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight,
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLost();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      33,
      (container.clientWidth || window.innerWidth) /
        Math.max(container.clientHeight || window.innerHeight, 1),
      0.1,
      40,
    );

    const studioEnv = createStudioEnvironment(renderer);
    scene.environment = studioEnv.envMap;

    // =========================================================================
    // BRADESCO-STYLE 9-LAYER 3D MOTION-ECHO / AFTERIMAGE RIBBON BEHIND THE CARD
    // Uses a real transform history buffer + perspective-compensated fan offset
    // so it is unmistakably visible on Home AND trails behind every spin/descent!
    // =========================================================================
    const echoShape = createEchoRoundedShape(
      CARD_DIMENSIONS.width,
      CARD_DIMENSIONS.height,
      CARD_DIMENSIONS.radius,
    );
    const echoPlaneGeo = new THREE.ShapeGeometry(echoShape, 28);
    const echoOutlinePts = echoShape.getPoints(56).map((p) => new THREE.Vector3(p.x, p.y, 0.002));
    const echoOutlineGeo = new THREE.BufferGeometry().setFromPoints(echoOutlinePts);

    interface EchoSlice {
      group: THREE.Group;
      fillMat: THREE.MeshBasicMaterial;
      edgeMat: THREE.LineBasicMaterial;
      baseFillOpacity: number;
      baseEdgeOpacity: number;
    }

    const echoSlices: EchoSlice[] = [];
    const echoGroupRoot = new THREE.Group();
    scene.add(echoGroupRoot);

    for (let i = 0; i < ECHO_COUNT; i++) {
      const ratio = i / (ECHO_COUNT - 1); // 0 -> 1
      const falloff = Math.pow(1 - ratio * 0.86, 1.35);

      const g = new THREE.Group();

      // Subtle, refined orchid-violet afterimage slices (never oversized)
      const color = new THREE.Color().lerpColors(
        new THREE.Color('#9c2cf3'),
        new THREE.Color('#e2b6ff'),
        ratio * 0.65,
      );

      const fillMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.19 * falloff,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const edgeMat = new THREE.LineBasicMaterial({
        color: new THREE.Color('#e6b8ff'),
        transparent: true,
        opacity: 0.34 * falloff,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(echoPlaneGeo, fillMat);
      const edge = new THREE.LineLoop(echoOutlineGeo, edgeMat);
      g.add(mesh, edge);
      g.renderOrder = -20 - i;
      echoGroupRoot.add(g);

      echoSlices.push({
        group: g,
        fillMat,
        edgeMat,
        baseFillOpacity: 0.19 * falloff,
        baseEdgeOpacity: 0.34 * falloff,
      });
    }

    const cardRig = createMetallicCard(renderer.capabilities.getMaxAnisotropy());
    scene.add(cardRig.root);

    // Cinematic soft studio lights (broad reflections without harsh circular bulb hotspots)
    const ambientLight = new THREE.AmbientLight('#e9d5ff', 0.72);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.05);
    keyLight.position.set(-3.2, 4.8, 6.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#d8a6fa', 0.95);
    fillLight.position.set(4.5, -2.5, 5.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#c048ff', 10, 22, 1.5);
    rimLight.position.set(-4.8, -1.6, -4.0);
    scene.add(rimLight);

    const goldAccentLight = new THREE.PointLight('#fde68a', 2.4, 18, 1.8);
    goldAccentLight.position.set(-3.5, 1.8, 6.8);
    scene.add(goldAccentLight);

    const specularLight = new THREE.PointLight('#f5e1ff', 3.4, 24, 1.6);
    specularLight.position.set(2.4, 2.2, 7.6);
    scene.add(specularLight);

    let stageRightX = 1.54;
    let stageBaseY = 0;
    let stageScale = 0.78;
    let viewWidth = container.clientWidth || window.innerWidth;
    let viewHeight = container.clientHeight || window.innerHeight;
    let isMobile = viewWidth < 768;

    const updateLayout = () => {
      viewWidth = Math.max(container.clientWidth, 1);
      viewHeight = Math.max(container.clientHeight, 1);
      isMobile = viewWidth < 768;

      camera.aspect = viewWidth / viewHeight;
      renderer.setPixelRatio(getCappedDpr());
      renderer.setSize(viewWidth, viewHeight);

      if (viewWidth >= 1280) {
        camera.position.set(0, 0, 7.35);
        stageRightX = 1.52;
        stageBaseY = -0.02;
        stageScale = 0.78;
      } else if (viewWidth >= 1024) {
        camera.position.set(0, 0, 7.85);
        stageRightX = 1.32;
        stageBaseY = -0.02;
        stageScale = 0.73;
      } else if (viewWidth >= 640) {
        camera.position.set(0, 0, 8.8);
        stageRightX = 0;
        stageBaseY = -0.84;
        stageScale = 0.68;
      } else {
        camera.position.set(0, 0, 10.2);
        stageRightX = 0;
        stageBaseY = -0.96;
        stageScale = 0.62;
      }

      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
    };

    updateLayout();

    const resizeObserver = new ResizeObserver(updateLayout);
    resizeObserver.observe(container);

    let isTabActive = !document.hidden;
    let rafId = 0;
    let lastTime = performance.now();

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const projVec = new THREE.Vector3();
    const cardScreenCenter = new THREE.Vector3();
    const calloutAnchors: CalloutAnchorMap = {
      backShell: { x: 0, y: 0, visible: false },
      nfcCore: { x: 0, y: 0, visible: false },
      frontBase: { x: 0, y: 0, visible: false },
      chip: { x: 0, y: 0, visible: false },
      contactless: { x: 0, y: 0, visible: false },
      nuLogo: { x: 0, y: 0, visible: false },
      mastercard: { x: 0, y: 0, visible: false },
    };

    const projectObjectToScreen = (
      obj: THREE.Object3D,
      localOffsetX: number,
      localOffsetY: number,
      out: { x: number; y: number; visible: boolean },
    ) => {
      projVec.set(localOffsetX, localOffsetY, 0);
      obj.localToWorld(projVec);
      projVec.project(camera);
      out.x = (projVec.x * 0.5 + 0.5) * viewWidth;
      out.y = (-projVec.y * 0.5 + 0.5) * viewHeight;
      out.visible = projVec.z < 1;
    };

    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothRotY = stateRef.current.rotationY;
    let smoothRotX = stateRef.current.rotationX;
    let smoothRotZ = stateRef.current.rotationZ;

    // Ring buffer storing real 60fps card transforms for genuine Bradesco-style afterimage trails!
    const history: CardTransformSample[] = [];
    let historyInitialized = false;

    const { assembledPos } = cardRig;

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isTabActive) return;

      const s = stateRef.current;

      const clampedOpacity = Math.max(0, Math.min(1, s.cardOpacity));
      container.style.opacity = clampedOpacity.toFixed(3);
      if (auraRef.current) {
        auraRef.current.style.opacity = (clampedOpacity * s.intro * 0.92).toFixed(3);
      }

      if (clampedOpacity <= 0.004) {
        onCalloutsUpdate(calloutAnchors, 0);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;

      const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-9.0 * dt);
      smoothPointerX += (s.pointerX - smoothPointerX) * lerpFactor;
      smoothPointerY += (s.pointerY - smoothPointerY) * lerpFactor;

      const floatBreath = reducedMotion ? 0 : Math.sin(t * 1.55) * 0.036 * (1 - s.explode * 0.85);
      const floatTilt = reducedMotion ? 0 : Math.cos(t * 1.15) * 0.02 * (1 - s.explode);

      // Dampen pointer rotation during exploded blueprint so all 3 slabs + 4 components stay razor-level!
      const ptrRotScale = 1 - s.explode * 0.88;
      const targetRotY = s.rotationY + smoothPointerX * 0.2 * ptrRotScale;
      const targetRotX = s.rotationX - smoothPointerY * 0.13 * ptrRotScale + floatTilt;
      const targetRotZ = s.rotationZ - smoothPointerX * 0.032 * ptrRotScale;

      smoothRotY += (targetRotY - smoothRotY) * lerpFactor;
      smoothRotX += (targetRotX - smoothRotX) * lerpFactor;
      smoothRotZ += (targetRotZ - smoothRotZ) * lerpFactor;

      const introEase = reducedMotion ? 1 : s.intro;
      const introDropY = (1 - introEase) * -2.0;
      const introDropX = (1 - introEase) * 0.5;
      const introScale = 0.86 + introEase * 0.14;

      const currentX = stageRightX * (1 - s.centerGlide) + s.cardOffsetX;
      const currentY = stageBaseY * (1 - s.centerGlide * 0.85);

      const cardPosX = currentX + introDropX + smoothPointerX * 0.11;
      const cardPosY = currentY + s.cardOffsetY + floatBreath + introDropY - smoothPointerY * 0.07;
      const cardScaleVal = stageScale * s.cardScale * introScale;

      cardRig.root.position.set(cardPosX, cardPosY, 0);
      cardRig.root.scale.setScalar(cardScaleVal);
      cardRig.root.rotation.set(smoothRotX, smoothRotY, smoothRotZ);

      // =======================================================================
      // UPDATE 9-LAYER BRADESCO-STYLE MOTION-ECHO TRAIL (HISTORY RING BUFFER)
      // =======================================================================
      const exp = reducedMotion ? 0 : s.explode;
      const sample: CardTransformSample = {
        x: cardPosX,
        y: cardPosY,
        rx: smoothRotX,
        ry: smoothRotY,
        rz: smoothRotZ,
        scale: cardScaleVal,
      };

      if (!historyInitialized) {
        for (let h = 0; h < HISTORY_LENGTH; h++) {
          history.push({ ...sample });
        }
        historyInitialized = true;
      } else {
        history.unshift(sample);
        if (history.length > HISTORY_LENGTH) history.pop();
      }

      // Measure live motion speed to gently enhance echo during spin
      const oldest = history[Math.min(14, history.length - 1)];
      const motionMag =
        Math.abs(sample.ry - oldest.ry) * 0.95 +
        Math.abs(sample.x - oldest.x) * 0.55 +
        Math.abs(sample.y - oldest.y) * 0.55;
      const dynamicBoost = Math.min(1.28, 0.92 + motionMag * 0.25);

      // Fade echo cleanly when card opens into exploded parts OR when echoStrength is lowered
      const echoVisibility = reducedMotion
        ? 0
        : THREE.MathUtils.clamp(1 - exp * 1.6, 0, 1) *
          introEase *
          THREE.MathUtils.clamp(s.echoStrength, 0, 1);

      for (let i = 0; i < ECHO_COUNT; i++) {
        const slice = echoSlices[i];
        const step = i + 1;
        const histIdx = Math.min(history.length - 1, step * 2);
        const past = history[histIdx];

        // Compact, tight luxury trail tucked neatly behind the card (never larger than card!)
        const zBack = -0.045 * step;
        const fanX = step * 0.056;
        const fanY = step * 0.024;

        slice.group.position.set(past.x + fanX, past.y + fanY, zBack);
        slice.group.rotation.set(past.rx, past.ry, past.rz);
        slice.group.scale.setScalar(past.scale * (1 - step * 0.014));

        slice.fillMat.opacity = Math.min(0.28, slice.baseFillOpacity * echoVisibility * dynamicBoost);
        slice.edgeMat.opacity = Math.min(0.42, slice.baseEdgeOpacity * echoVisibility * dynamicBoost);
        slice.group.visible = echoVisibility > 0.01;
      }

      // =======================================================================
      // FULL-SCREEN ORDERED 2-ROW HARDWARE BLUEPRINT EXPLOSION
      // ROW 1 (Upper-Center): 3 perfectly level slabs (Back -> NFC Core -> Front Base)
      // ROW 2 (Lower Showcase): 4 detached precision components (Chip | NFC | Logo Nu | Mastercard)
      // =======================================================================
      const microFloat = (phase: number, amp: number) =>
        reducedMotion ? 0 : Math.sin(t * 1.85 + phase) * amp * exp;

      cardRig.coreGroup.visible = exp < 0.06;

      const slabSpacingX = isMobile ? 0 : 4.02;
      const slabRowY = isMobile ? 0 : 0.72;
      const mobileStackY = isMobile ? 2.48 : 0;

      // 1. ROW 1 LEFT: Verso & Tarja (level at z=0, flipped 180° cleanly)
      const backFlipEase = THREE.MathUtils.smoothstep(exp, 0.12, 0.78);
      cardRig.backShellGroup.position.set(
        -slabSpacingX * exp,
        (slabRowY - mobileStackY) * exp + microFloat(0.4, 0.014),
        0,
      );
      cardRig.backShellGroup.rotation.y = backFlipEase * Math.PI;

      // 2. ROW 1 CENTER: Circuito NFC Interno (level at z=0, 100% unobstructed)
      cardRig.innerCircuitGroup.position.set(
        0,
        slabRowY * exp + microFloat(1.2, 0.014),
        0,
      );
      const circuitOpacity = THREE.MathUtils.clamp((exp - 0.02) * 1.7, 0, 0.98);
      cardRig.innerCircuitMat.opacity = circuitOpacity;
      cardRig.innerCircuitGroup.visible = circuitOpacity > 0.01;

      // 3. ROW 1 RIGHT: Base Metálica Frontal (level at z=0, cleanly stripped bare!)
      const frontPlateX = slabSpacingX * exp;
      const frontPlateY = (slabRowY + mobileStackY) * exp + microFloat(2.0, 0.014);
      cardRig.frontPlateGroup.position.set(frontPlateX, frontPlateY, 0);

      // Subtle edge contours highlight all 3 separated slabs
      const outlineOpacity = THREE.MathUtils.clamp((exp - 0.04) * 1.5, 0, 0.78);
      for (const loop of cardRig.slabOutlines) {
        (loop.material as THREE.LineBasicMaterial).opacity = outlineOpacity;
        loop.visible = outlineOpacity > 0.01;
      }

      // 4. ROW 2: DETACHED HARDWARE COMPONENTS SPREAD EVENLY ACROSS FULL WIDTH BELOW THE 3 SLABS!
      // Because these 4 meshes are children of frontPlateGroup (at frontPlateX, frontPlateY),
      // we convert each target root-space slot (targetRootX, targetRootY) into frontPlateGroup local space.
      const pChip = reducedMotion ? 0 : s.popChip;
      const pNfc = reducedMotion ? 0 : s.popContactless;
      const pNu = reducedMotion ? 0 : s.popNuLogo;
      const pMc = reducedMotion ? 0 : s.popMastercard;
      const pStripe = reducedMotion ? 0 : s.popBackStripe;

      const row2RootY = isMobile ? -1.4 : -2.18;

      // Chip EMV Ouro -> Row 2 Slot 1 (Far Left)
      const [chipX, chipY, chipZ] = assembledPos.chip;
      const chipTargetLocalX = (isMobile ? -1.35 : -4.25) - frontPlateX;
      const chipTargetLocalY = row2RootY - frontPlateY;
      cardRig.chipGroup.position.set(
        THREE.MathUtils.lerp(chipX, chipTargetLocalX, pChip),
        THREE.MathUtils.lerp(chipY, chipTargetLocalY, pChip) + microFloat(0.6, 0.018),
        chipZ + pChip * 0.25,
      );
      cardRig.chipGroup.rotation.y = pChip * Math.sin(t * 1.2) * 0.14;
      cardRig.chipGroup.scale.setScalar(1 + pChip * 0.95);

      // Aproximação NFC -> Row 2 Slot 2 (Center-Left)
      const [nfcX, nfcY, nfcZ] = assembledPos.contactless;
      const nfcTargetLocalX = (isMobile ? -0.45 : -1.42) - frontPlateX;
      const nfcTargetLocalY = row2RootY - frontPlateY;
      cardRig.contactlessMesh.position.set(
        THREE.MathUtils.lerp(nfcX, nfcTargetLocalX, pNfc),
        THREE.MathUtils.lerp(nfcY, nfcTargetLocalY, pNfc) + microFloat(1.3, 0.018),
        nfcZ + pNfc * 0.25,
      );
      cardRig.contactlessMesh.scale.setScalar(1 + pNfc * 1.15);

      // Logo Nu -> Row 2 Slot 3 (Center-Right)
      const [nuX, nuY, nuZ] = assembledPos.nuLogo;
      const nuTargetLocalX = (isMobile ? 0.45 : 1.42) - frontPlateX;
      const nuTargetLocalY = row2RootY - frontPlateY;
      cardRig.nuLogoMesh.position.set(
        THREE.MathUtils.lerp(nuX, nuTargetLocalX, pNu),
        THREE.MathUtils.lerp(nuY, nuTargetLocalY, pNu) + microFloat(2.0, 0.018),
        nuZ + pNu * 0.25,
      );
      cardRig.nuLogoMesh.scale.setScalar(1 + pNu * 0.85);

      // Selo Mastercard -> Row 2 Slot 4 (Far Right)
      const [mcX, mcY, mcZ] = assembledPos.mastercard;
      const mcTargetLocalX = (isMobile ? 1.35 : 4.25) - frontPlateX;
      const mcTargetLocalY = row2RootY - frontPlateY;
      cardRig.mastercardMesh.position.set(
        THREE.MathUtils.lerp(mcX, mcTargetLocalX, pMc),
        THREE.MathUtils.lerp(mcY, mcTargetLocalY, pMc) + microFloat(2.7, 0.018),
        mcZ + pMc * 0.25,
      );
      cardRig.mastercardMesh.scale.setScalar(1 + pMc * 0.85);

      // Rear magnetic stripe stays flush with the back plate edges (zero perspective overhang)
      const [stX, stY, stZ] = assembledPos.backStripe;
      cardRig.backStripe.position.set(stX, stY, stZ - pStripe * 0.006);

      // Soft sweeping studio reflections + brighter warm highlight for the gold EMV chip
      const flare = s.specularFlare;
      const sweepX = currentX + s.specularSweep * 2.8 + smoothPointerX * 2.0;
      const sweepY = 1.9 - flare * 0.5 - smoothPointerY * 1.4;
      const sweepZ = 7.4 - flare * 1.4;

      specularLight.position.set(sweepX, sweepY, sweepZ);
      specularLight.intensity = 3.2 + flare * 14.0;

      rimLight.position.set(currentX - 4.0, -1.4 + Math.sin(t * 0.6) * 0.35, -3.8);
      goldAccentLight.position.set(currentX - 1.6, 0.8 - exp * 1.6, 5.8);
      goldAccentLight.intensity = 3.6 + pChip * 4.5;

      cardRig.root.updateMatrixWorld(true);
      renderer.render(scene, camera);

      const cw = container.clientWidth || viewWidth;
      const ch = container.clientHeight || viewHeight;

      if (auraRef.current) {
        cardScreenCenter.copy(cardRig.root.position).project(camera);
        const ax = (cardScreenCenter.x * 0.5 + 0.5) * cw;
        const ay = (-cardScreenCenter.y * 0.5 + 0.5) * ch;
        const auraScale = Math.max(0.48, s.cardScale * 0.82 * (1 + exp * 0.25));
        auraRef.current.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0) translate(-50%, -50%) scale(${auraScale.toFixed(3)})`;
      }

      if (s.calloutOpacity > 0.01) {
        // Row 1 labels directly centered beneath the 3 main slabs
        projectObjectToScreen(cardRig.backShellGroup, 0, -1.36, calloutAnchors.backShell);
        projectObjectToScreen(cardRig.innerCircuitGroup, 0, -1.36, calloutAnchors.nfcCore);
        projectObjectToScreen(cardRig.frontPlateGroup, 0, -1.36, calloutAnchors.frontBase);
        // Row 2 labels cleanly centered well beneath each of the 4 detached precision components
        projectObjectToScreen(cardRig.chipGroup, 0, -0.34, calloutAnchors.chip);
        projectObjectToScreen(cardRig.contactlessMesh, 0, -0.24, calloutAnchors.contactless);
        projectObjectToScreen(cardRig.nuLogoMesh, 0, -0.28, calloutAnchors.nuLogo);
        projectObjectToScreen(cardRig.mastercardMesh, 0, -0.34, calloutAnchors.mastercard);
        onCalloutsUpdate(calloutAnchors, s.calloutOpacity);
      } else {
        onCalloutsUpdate(calloutAnchors, 0);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      echoPlaneGeo.dispose();
      echoOutlineGeo.dispose();
      echoSlices.forEach((slice) => {
        slice.fillMat.dispose();
        slice.edgeMat.dispose();
      });

      cardRig.dispose();
      studioEnv.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [stateRef, onContextLost, onCalloutsUpdate]);

  return (
    <>
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[19] h-[440px] w-[440px] rounded-full will-change-transform sm:h-[520px] sm:w-[520px]"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(168, 56, 255, 0.3) 0%, rgba(139, 24, 230, 0.14) 38%, rgba(72, 16, 138, 0.05) 62%, transparent 74%)',
          filter: 'blur(26px)',
        }}
      />

      <div
        ref={containerRef}
        className="pointer-events-none fixed inset-0 z-20 h-screen w-screen will-change-opacity"
        aria-hidden="true"
      />
    </>
  );
}
