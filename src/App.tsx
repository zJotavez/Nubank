import { useCallback, useEffect, useRef, useState } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import {
  createInitialHeroState,
  type CalloutAnchorMap,
  type HeroSceneState,
} from './types/hero';
import { isWebGLAvailable, prefersReducedMotion } from './utils/webgl';
import { Header, type NavTarget } from './components/Header';
import { CardScene3D } from './components/CardScene3D';
import { CardFallback2D } from './components/CardFallback2D';
import { HeroSection } from './components/HeroSection';
import { EcosystemSection } from './components/EcosystemSection';
import { UltravioletaSection } from './components/UltravioletaSection';
import { OpeningStepsAndFooter } from './components/OpeningStepsAndFooter';

export function App() {
  const lenisRef = useSmoothScroll();
  const headerRef = useRef<HTMLElement>(null);
  const sceneStateRef = useRef<HeroSceneState>(createInitialHeroState());

  // 7 floating 3D-tracked callout pills across the full-page ordered exploded showcase
  const calloutBackRef = useRef<HTMLDivElement>(null);
  const calloutNfcCoreRef = useRef<HTMLDivElement>(null);
  const calloutFrontBaseRef = useRef<HTMLDivElement>(null);
  const calloutChipRef = useRef<HTMLDivElement>(null);
  const calloutContactlessRef = useRef<HTMLDivElement>(null);
  const calloutNuLogoRef = useRef<HTMLDivElement>(null);
  const calloutMastercardRef = useRef<HTMLDivElement>(null);

  const [useWebGL, setUseWebGL] = useState<boolean>(() => isWebGLAvailable());
  const [headerTheme, setHeaderTheme] = useState<'dark' | 'light'>('dark');

  const handleContextLost = useCallback(() => {
    setUseWebGL(false);
  }, []);

  const handleCalloutsUpdate = useCallback(
    (anchors: CalloutAnchorMap, opacity: number) => {
      const applyPill = (
        el: HTMLDivElement | null,
        pt: { x: number; y: number; visible: boolean },
        dx: number,
        dy: number,
        centered = false,
      ) => {
        if (!el) return;
        const vis = opacity > 0.01 && pt.visible;
        el.style.opacity = vis ? opacity.toFixed(3) : '0';
        if (vis) {
          const lift = (1 - opacity) * 10;
          const xOffset = centered ? '-50%' : '0%';
          el.style.transform = `translate3d(${(pt.x + dx).toFixed(1)}px, ${(pt.y + dy + lift).toFixed(1)}px, 0) translateX(${xOffset})`;
        }
      };

      applyPill(calloutBackRef.current, anchors.backShell, 0, 12, true);
      applyPill(calloutNfcCoreRef.current, anchors.nfcCore, 0, 12, true);
      applyPill(calloutFrontBaseRef.current, anchors.frontBase, 0, 12, true);
      applyPill(calloutChipRef.current, anchors.chip, 0, 24, true);
      applyPill(calloutContactlessRef.current, anchors.contactless, 0, 22, true);
      applyPill(calloutNuLogoRef.current, anchors.nuLogo, 0, 24, true);
      applyPill(calloutMastercardRef.current, anchors.mastercard, 0, 24, true);
    },
    [],
  );

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      sceneStateRef.current.pointerX = Math.max(-1, Math.min(1, nx));
      sceneStateRef.current.pointerY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      sceneStateRef.current.pointerX = 0;
      sceneStateRef.current.pointerY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  const jumpToHeroProgress = useCallback(
    (targetProgress: number) => {
      const heroEl = document.getElementById('topo');
      if (!heroEl) return;
      const maxScroll = heroEl.offsetHeight - window.innerHeight;
      const destination = heroEl.offsetTop + Math.max(0, maxScroll) * targetProgress;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(destination, { duration: 1.4 });
      } else {
        window.scrollTo({ top: destination, behavior: 'smooth' });
      }
    },
    [lenisRef],
  );

  const handleNavigate = useCallback(
    (target: NavTarget) => {
      if (target === 'topo') {
        jumpToHeroProgress(0);
        return;
      }
      if (target === 'camadas') {
        jumpToHeroProgress(0.45);
        return;
      }
      const el = document.getElementById(target);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.4 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [jumpToHeroProgress, lenisRef],
  );

  return (
    <main className="relative min-h-screen w-full bg-[#05020f] text-white">
      <Header ref={headerRef} theme={headerTheme} onNavigate={handleNavigate} />

      {useWebGL ? (
        <CardScene3D
          stateRef={sceneStateRef}
          onContextLost={handleContextLost}
          onCalloutsUpdate={handleCalloutsUpdate}
        />
      ) : (
        <CardFallback2D stateRef={sceneStateRef} />
      )}

      {/* 7 Clean Text-Only 3D-Projected Labels Across Full-Page Ordered Exploded Parts */}
      <div className="pointer-events-none fixed inset-0 z-30 hidden md:block">
        <div ref={calloutBackRef} className="callout-pill opacity-0">
          <span>01 Verso & Tarja</span>
        </div>
        <div ref={calloutNfcCoreRef} className="callout-pill opacity-0">
          <span>02 Circuito NFC Interno</span>
        </div>
        <div ref={calloutFrontBaseRef} className="callout-pill opacity-0">
          <span>03 Base Metálica</span>
        </div>
        <div ref={calloutChipRef} className="callout-pill opacity-0">
          <span>Chip EMV Ouro</span>
        </div>
        <div ref={calloutContactlessRef} className="callout-pill opacity-0">
          <span>Aproximação NFC</span>
        </div>
        <div ref={calloutNuLogoRef} className="callout-pill opacity-0">
          <span>Logo Nu</span>
        </div>
        <div ref={calloutMastercardRef} className="callout-pill opacity-0">
          <span>Mastercard</span>
        </div>
      </div>

      {/* PARTE 1 — Hero 3D */}
      <HeroSection
        sceneStateRef={sceneStateRef}
        headerRef={headerRef}
        onJumpToHeroProgress={jumpToHeroProgress}
        onNavigate={handleNavigate}
      />

      {/* PARTE 2 + 3A — Marquee Ecossistema + Carrossel Pinned de 4 Abas do App */}
      <EcosystemSection
        sceneStateRef={sceneStateRef}
        headerRef={headerRef}
        lenisRef={lenisRef}
        onHeaderThemeChange={setHeaderTheme}
      />

      {/* PARTE 3B — Nubank Ultravioleta Mastercard Black */}
      <UltravioletaSection onHeaderThemeChange={setHeaderTheme} />

      {/* PARTE 4 — Sua conta em 3 passos (iPhone Roxo Interativo + Zoom na Tela) + Clímax Final + Footer */}
      <OpeningStepsAndFooter
        lenisRef={lenisRef}
        onHeaderThemeChange={setHeaderTheme}
        onNavigate={handleNavigate}
      />
    </main>
  );
}

export default App;
