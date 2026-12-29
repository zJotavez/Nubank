import { useEffect, useRef } from 'react';
import type { HeroSceneState } from '../types/hero';
import { prefersReducedMotion } from '../utils/webgl';

interface CardFallback2DProps {
  stateRef: React.MutableRefObject<HeroSceneState>;
}

/**
 * High-craft fixed CSS 3D fallback spanning Section 1 -> Section 2 when WebGL is unavailable.
 */
export function CardFallback2D({ stateRef }: CardFallback2DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const frontLayerRef = useRef<HTMLDivElement>(null);
  const nfcLayerRef = useRef<HTMLDivElement>(null);
  const backLayerRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLImageElement>(null);
  const nfcIconRef = useRef<HTMLImageElement>(null);
  const nuRef = useRef<HTMLImageElement>(null);
  const mcRef = useRef<HTMLImageElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = prefersReducedMotion();
    let rafId = 0;

    const update = () => {
      rafId = window.requestAnimationFrame(update);
      const s = stateRef.current;

      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = Math.max(0, Math.min(1, s.cardOpacity)).toFixed(3);
      }

      if (stageRef.current) {
        const isDesktop = window.innerWidth >= 1024;
        const offsetX = isDesktop ? (1 - s.centerGlide) * 18 + s.cardOffsetX * 8 : 0;
        const offsetY = -s.cardOffsetY * 14;
        stageRef.current.style.transform = `translate3d(${offsetX.toFixed(2)}vw, ${offsetY.toFixed(1)}vh, 0)`;
      }

      if (cardRef.current) {
        const rotYDeg = (s.rotationY * 180) / Math.PI + s.pointerX * 13;
        const rotXDeg = (s.rotationX * 180) / Math.PI - s.pointerY * 9;
        const rotZDeg = (s.rotationZ * 180) / Math.PI;
        const introY = reducedMotion ? 0 : (1 - s.intro) * 120;
        const scale = (0.9 + s.intro * 0.1) * s.cardScale;
        cardRef.current.style.transform = `translate3d(0, ${introY.toFixed(1)}px, 0) rotateX(${rotXDeg.toFixed(2)}deg) rotateY(${rotYDeg.toFixed(2)}deg) rotateZ(${rotZDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }

      const exp = reducedMotion ? 0 : s.explode;
      if (frontLayerRef.current) {
        frontLayerRef.current.style.transform = `translate3d(0, 0, ${(exp * 68).toFixed(1)}px)`;
      }
      if (nfcLayerRef.current) {
        nfcLayerRef.current.style.opacity = `${Math.min(0.95, exp * 1.4).toFixed(2)}`;
      }
      if (backLayerRef.current) {
        backLayerRef.current.style.transform = `translate3d(0, 0, ${(-exp * 68).toFixed(1)}px) rotateY(180deg)`;
      }

      const zScale = reducedMotion ? 0 : 1;
      if (chipRef.current) {
        chipRef.current.style.transform = `translate3d(0, 0, ${(s.popChip * 44 * zScale + 3).toFixed(1)}px)`;
      }
      if (nfcIconRef.current) {
        nfcIconRef.current.style.transform = `translate3d(0, 0, ${(s.popContactless * 52 * zScale + 3).toFixed(1)}px)`;
      }
      if (nuRef.current) {
        nuRef.current.style.transform = `translate3d(0, 0, ${(s.popNuLogo * 56 * zScale + 3).toFixed(1)}px)`;
      }
      if (mcRef.current) {
        mcRef.current.style.transform = `translate3d(0, 0, ${(s.popMastercard * 60 * zScale + 3).toFixed(1)}px)`;
      }

      if (sheenRef.current) {
        const posX = 50 + s.specularSweep * 28 + s.pointerX * 26;
        const posY = 50 - s.pointerY * 22;
        const flareAlpha = 0.24 + s.specularFlare * 0.65;
        sheenRef.current.style.background = `radial-gradient(circle at ${posX.toFixed(1)}% ${posY.toFixed(1)}%, rgba(255,255,255,${flareAlpha.toFixed(2)}) 0%, rgba(216,180,254,${(0.18 + s.specularFlare * 0.28).toFixed(2)}) 26%, transparent 62%)`;
      }
    };

    rafId = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(rafId);
  }, [stateRef]);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed inset-0 z-20 flex items-end justify-center pb-24 will-change-opacity sm:pb-28 lg:items-center lg:pb-0"
      aria-label="Visualização interativa do cartão metálico Nubank em modo compatível"
    >
      <div
        ref={stageRef}
        className="perspective-stage relative w-[min(82vw,440px)] will-change-transform lg:w-[min(38vw,500px)]"
      >
        <div
          ref={cardRef}
          className="preserve-3d relative aspect-[1.5858/1] w-full will-change-transform"
        >
          <div
            ref={nfcLayerRef}
            className="preserve-3d absolute inset-0 rounded-[18px] border border-purple-300/45 bg-[#3d126d]/80 opacity-0 shadow-[0_0_32px_rgba(168,85,247,0.35)]"
          >
            <div className="absolute inset-3 rounded-[13px] border border-purple-200/45" />
            <div className="absolute inset-6 rounded-[10px] border border-purple-200/35" />
            <div className="absolute inset-9 rounded-[8px] border border-purple-200/25" />
          </div>

          <div
            ref={frontLayerRef}
            className="backface-hidden preserve-3d absolute inset-0 rounded-[18px] border border-purple-300/30 shadow-[0_32px_90px_-12px_rgba(130,10,209,0.55),0_0_0_1px_rgba(255,255,255,0.12)_inset]"
          >
            <img
              src="/assets/card/card-base.jpg"
              alt="Base metálica roxa do cartão Nubank"
              className="h-full w-full rounded-[17px] object-cover"
            />
            <div
              ref={sheenRef}
              className="pointer-events-none absolute inset-0 rounded-[17px] mix-blend-screen"
            />
            <img
              ref={chipRef}
              src="/assets/card/chip-gold.png"
              alt=""
              className="absolute left-[9%] top-[35.2%] w-[14.2%] rounded-[4px] drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]"
            />
            <img
              ref={nfcIconRef}
              src="/assets/card/contactless.png"
              alt=""
              className="absolute left-[25.2%] top-[38.4%] w-[5.6%] drop-shadow-[0_8px_12px_rgba(0,0,0,0.35)]"
            />
            <img
              ref={nuRef}
              src="/assets/card/nu-logo.png"
              alt=""
              className="absolute left-[76.4%] top-[12.8%] w-[17.4%] drop-shadow-[0_10px_16px_rgba(0,0,0,0.4)]"
            />
            <img
              ref={mcRef}
              src="/assets/card/mastercard.png"
              alt=""
              className="absolute left-[76.8%] top-[71.6%] w-[18.4%] drop-shadow-[0_10px_16px_rgba(0,0,0,0.4)]"
            />
          </div>

          <div
            ref={backLayerRef}
            className="backface-hidden absolute inset-0 overflow-hidden rounded-[18px] border border-purple-300/25 shadow-[0_32px_90px_-12px_rgba(130,10,209,0.5)]"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <img
              src="/assets/card/card-back.jpg"
              alt="Verso do cartão metálico Nubank"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
