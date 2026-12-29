import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/webgl';

interface PlanetEarthNucleusProps {
  accentHex?: string;
}

/**
 * Simplified, geographically faithful [lon, lat] continent polygons (degrees)
 * projected onto a real rotating 3D sphere with axial tilt and back-face horizon clipping.
 */
const CONTINENTS: [number, number][][] = [
  // South America (distinctive Brazil / Cone Sul silhouette)
  [
    [-81, 9], [-76, 11], [-69, 12], [-61, 10], [-51, 2], [-44, -2], [-35, -6],
    [-35, -10], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38],
    [-65, -43], [-68, -54], [-72, -55], [-75, -46], [-72, -33], [-71, -18],
    [-78, -11], [-81, -4], [-79, 2],
  ],
  // North & Central America
  [
    [-165, 62], [-150, 70], [-130, 69], [-110, 68], [-92, 62], [-80, 62],
    [-64, 58], [-55, 50], [-65, 44], [-74, 40], [-81, 31], [-81, 25],
    [-84, 30], [-96, 28], [-97, 21], [-88, 21], [-84, 14], [-80, 9],
    [-86, 11], [-94, 16], [-105, 20], [-112, 29], [-117, 33], [-124, 41],
    [-125, 49], [-136, 57], [-152, 60],
  ],
  // Greenland
  [
    [-52, 60], [-42, 61], [-34, 68], [-20, 76], [-26, 82], [-48, 82], [-60, 76], [-54, 68],
  ],
  // Africa (faithful Horn, Gulf of Guinea & Cape)
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [20, 32], [32, 31], [38, 22],
    [43, 12], [51, 11], [41, -1], [40, -12], [35, -24], [28, -33], [18, -34],
    [14, -22], [12, -8], [9, 3], [2, 6], [-8, 5], [-16, 11],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [12, 56],
    [5, 61], [15, 69], [29, 70], [40, 66], [42, 55], [32, 46], [26, 41],
    [22, 37], [16, 40], [12, 44], [5, 43], [0, 39], [-5, 36],
  ],
  // Eurasia / Asia
  [
    [40, 66], [68, 72], [105, 76], [140, 72], [170, 66], [162, 56], [142, 54],
    [136, 43], [129, 35], [121, 31], [116, 22], [108, 12], [101, 2], [96, 16],
    [88, 22], [80, 9], [72, 20], [62, 25], [52, 25], [44, 14], [36, 28],
    [35, 37], [42, 44], [48, 52],
  ],
  // Australia
  [
    [114, -22], [124, -16], [136, -12], [143, -12], [153, -25], [150, -37],
    [140, -38], [130, -32], [116, -34], [113, -27],
  ],
];

interface OrbitDef {
  tiltX: number; // radians
  tiltZ: number; // radians
  rx: number;
  ry: number;
  phaseSpeed: number;
  phaseOffset: number;
  lineWidth: number;
}

// Classic atomic electron-shell (eletrosfera) tilted 3D elliptical rings (tiltX ~ 22°-26° -> sleek 3:1 ellipses!)
const ELECTRON_ORBITS: OrbitDef[] = [
  { tiltX: 0.4, tiltZ: -0.46, rx: 2.38, ry: 2.38, phaseSpeed: 0.72, phaseOffset: 0.4, lineWidth: 1.75 },
  { tiltX: 0.42, tiltZ: 0.48, rx: 2.32, ry: 2.32, phaseSpeed: -0.58, phaseOffset: 2.3, lineWidth: 1.65 },
  { tiltX: 0.36, tiltZ: 1.48, rx: 1.92, ry: 1.92, phaseSpeed: 0.48, phaseOffset: 4.1, lineWidth: 1.35 },
];

export function PlanetEarthNucleus({ accentHex = '#c66bff' }: PlanetEarthNucleusProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentRef = useRef(accentHex);
  accentRef.current = accentHex;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const W = 460;
    const H = 310;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = W / 2;
    const cy = H / 2;
    const R = 64; // Bold, unmistakable Planet Earth nucleus
    const axialTilt = 0.24; // Graceful visual axial tilt
    const cosTilt = Math.cos(axialTilt);
    const sinTilt = Math.sin(axialTilt);

    const projectLatLon = (lonDeg: number, latDeg: number, rotY: number) => {
      const lon = (lonDeg * Math.PI) / 180 + rotY;
      const lat = (latDeg * Math.PI) / 180;
      const clat = Math.cos(lat);
      const x0 = clat * Math.sin(lon);
      const y0 = -Math.sin(lat);
      const z0 = clat * Math.cos(lon);

      // Apply slight axial tilt around X so Americas/Europe look natural
      const y1 = y0 * cosTilt - z0 * sinTilt;
      const z1 = y0 * sinTilt + z0 * cosTilt;
      return { x: cx + x0 * R, y: cy + y1 * R, z: z1 };
    };

    // Project a 3D point on an inclined atomic electron-shell ring
    const projectOrbitPoint = (orbit: OrbitDef, theta: number) => {
      // Base circle in XZ plane scaled by R * rx
      const x0 = Math.cos(theta) * R * orbit.rx;
      const y0 = 0;
      const z0 = Math.sin(theta) * R * orbit.ry;

      // Tilt around X
      const cosX = Math.cos(orbit.tiltX);
      const sinX = Math.sin(orbit.tiltX);
      const y1 = y0 * cosX - z0 * sinX;
      const z1 = y0 * sinX + z0 * cosX;

      // Rotate around Z
      const cosZ = Math.cos(orbit.tiltZ);
      const sinZ = Math.sin(orbit.tiltZ);
      const x2 = x0 * cosZ - y1 * sinZ;
      const y2 = x0 * sinZ + y1 * cosZ;

      return { x: cx + x2, y: cy + y2, z: z1 };
    };

    const drawOrbitHalf = (orbit: OrbitDef, front: boolean, time: number) => {
      const steps = 96;
      ctx.save();
      ctx.lineCap = 'round';

      // Base translucent purple electron shell ring
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const pt = projectOrbitPoint(orbit, theta);
        const match = front ? pt.z >= 0 : pt.z < 0;
        if (match) {
          if (!started) {
            ctx.moveTo(pt.x, pt.y);
            started = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = front ? 'rgba(214, 146, 255, 0.72)' : 'rgba(139, 24, 230, 0.34)';
      ctx.lineWidth = front ? orbit.lineWidth : orbit.lineWidth * 0.85;
      if (front) {
        ctx.shadowColor = 'rgba(186, 86, 255, 0.75)';
        ctx.shadowBlur = 10;
      }
      ctx.stroke();

      // Traveling luminous energy arc pulse along the purple electron shell (no dots!)
      const arcStart = time * orbit.phaseSpeed + orbit.phaseOffset;
      const arcLen = 0.75;
      const arcSteps = 20;
      ctx.beginPath();
      let arcStarted = false;
      for (let i = 0; i <= arcSteps; i++) {
        const theta = arcStart + (i / arcSteps) * arcLen;
        const pt = projectOrbitPoint(orbit, theta);
        const match = front ? pt.z >= 0 : pt.z < 0;
        if (match) {
          if (!arcStarted) {
            ctx.moveTo(pt.x, pt.y);
            arcStarted = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        } else {
          arcStarted = false;
        }
      }
      ctx.strokeStyle = front ? 'rgba(248, 230, 255, 0.96)' : 'rgba(198, 120, 255, 0.5)';
      ctx.lineWidth = front ? orbit.lineWidth + 0.9 : orbit.lineWidth;
      ctx.shadowColor = '#d896ff';
      ctx.shadowBlur = front ? 14 : 6;
      ctx.stroke();
      ctx.restore();
    };

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      if (!reduced) {
        rafId = window.requestAnimationFrame(render);
      }

      const t = (now - startTime) * 0.001;
      // Start showing Americas + Atlantic + Europe/Africa immediately, rotating smoothly
      const rotY = 0.38 + (reduced ? 0 : t * 0.22);

      ctx.clearRect(0, 0, W, H);

      // 1. BACK HALVES OF THE 3 PURPLE ELETROSFERA ORBITS (behind the planet!)
      for (const orbit of ELECTRON_ORBITS) {
        drawOrbitHalf(orbit, false, t);
      }

      // 2. SOFT ATMOSPHERIC OUTER HALO BEHIND PLANET EARTH
      const outerHalo = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.48);
      outerHalo.addColorStop(0, 'rgba(168, 56, 255, 0.45)');
      outerHalo.addColorStop(0.5, 'rgba(123, 15, 214, 0.16)');
      outerHalo.addColorStop(1, 'rgba(10, 2, 24, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // 3. REAL 3D PLANET EARTH NUCLEUS (Clipped to Sphere)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // Deep dark obsidian-violet ocean sphere with realistic 3D terminator shading
      const oceanGrad = ctx.createRadialGradient(
        cx - R * 0.36,
        cy - R * 0.32,
        R * 0.08,
        cx + R * 0.1,
        cy + R * 0.1,
        R * 1.18,
      );
      oceanGrad.addColorStop(0, '#3a1468');
      oceanGrad.addColorStop(0.42, '#17062d');
      oceanGrad.addColorStop(0.78, '#090216');
      oceanGrad.addColorStop(1, '#04010a');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Fine geodesic wireframe latitude & longitude grid
      ctx.strokeStyle = 'rgba(226, 182, 255, 0.16)';
      ctx.lineWidth = 0.75;

      // Parallels (latitude)
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = projectLatLon(lon, lat, rotY);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Meridians (longitude)
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = projectLatLon(lon, lat, rotY);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Draw geographically faithful glowing ultraviolet continents!
      const landGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      landGrad.addColorStop(0, '#f0d4ff');
      landGrad.addColorStop(0.45, '#b64eff');
      landGrad.addColorStop(1, '#680cb8');

      for (const poly of CONTINENTS) {
        const projected = poly.map(([lon, lat]) => projectLatLon(lon, lat, rotY));
        // Only draw polygon if at least 2 points are on the visible front hemisphere
        const visibleCount = projected.filter((p) => p.z > -0.08).length;
        if (visibleCount < 3) continue;

        ctx.beginPath();
        let first = true;
        for (let i = 0; i < projected.length; i++) {
          const p = projected[i];
          // Clamp slightly back-facing vertices cleanly to the sphere horizon limb
          let px = p.x;
          let py = p.y;
          if (p.z < 0) {
            const dx = px - cx;
            const dy = py - cy;
            const dist = Math.hypot(dx, dy) || 1;
            px = cx + (dx / dist) * R;
            py = cy + (dy / dist) * R;
          }
          if (first) {
            ctx.moveTo(px, py);
            first = true ? false : false;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.closePath();

        ctx.fillStyle = landGrad;
        ctx.globalAlpha = 0.86;
        ctx.fill();

        // Crisp illuminated continent coastline + subtle geodesic edge highlight
        ctx.globalAlpha = 0.95;
        ctx.strokeStyle = 'rgba(246, 224, 255, 0.72)';
        ctx.lineWidth = 0.95;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      // Realistic 3D shadow overlay on the dark night side + specular day glow
      const shadeGrad = ctx.createRadialGradient(
        cx - R * 0.34,
        cy - R * 0.34,
        R * 0.12,
        cx,
        cy,
        R * 1.05,
      );
      shadeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
      shadeGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
      shadeGrad.addColorStop(0.84, 'rgba(6, 1, 18, 0.56)');
      shadeGrad.addColorStop(1, 'rgba(4, 0, 12, 0.86)');
      ctx.fillStyle = shadeGrad;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Luminous Fresnel atmospheric rim glow around the Earth
      const rimGrad = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R);
      rimGrad.addColorStop(0, 'rgba(186, 86, 255, 0)');
      rimGrad.addColorStop(0.75, 'rgba(196, 112, 255, 0.28)');
      rimGrad.addColorStop(1, 'rgba(245, 220, 255, 0.82)');
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Subtle hairline bright planetary edge
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(240, 212, 255, 0.55)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // 4. FRONT HALVES OF THE 3 PURPLE ELETROSFERA ORBITS (wrapping IN FRONT OF Planet Earth!)
      for (const orbit of ELECTRON_ORBITS) {
        drawOrbitHalf(orbit, true, t);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Planeta Terra 3D com eletrosfera roxa"
      className="pointer-events-none h-full w-full"
    />
  );
}
