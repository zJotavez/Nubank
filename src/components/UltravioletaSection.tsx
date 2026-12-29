import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../utils/webgl';
import { PlanetEarthNucleus } from './PlanetEarthNucleus';

gsap.registerPlugin(ScrollTrigger);

interface UltravioletaSectionProps {
  onHeaderThemeChange: (theme: 'dark' | 'light') => void;
}

type AtomIconKind = 'plane' | 'star' | 'iof' | 'global';

interface AtomSatellite {
  idx: number;
  id: AtomIconKind;
  label: string;
  sublabel: string;
  detail: string;
  posClass: string;
  floatClass: string;
  accentHex: string;
  accentSoft: string;
  iconBg: string;
  activeBorder: string;
  activeShadow: string;
  beamEnd: [number, number];
}

const ATOM_SATELLITES: AtomSatellite[] = [
  {
    idx: 0,
    id: 'plane',
    label: 'Salas VIP',
    sublabel: 'Acesso em aeroportos',
    detail: 'Embarque com conforto em salas VIP no Brasil e no exterior.',
    posClass: 'left-[0%] top-[6%] sm:left-[2%] sm:top-[7%]',
    floatClass: 'animate-float-slow',
    accentHex: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.24)',
    iconBg: 'from-[#38bdf8] via-[#0ea5e9] to-[#0369a1]',
    activeBorder: 'border-sky-400/80',
    activeShadow:
      'shadow-[0_14px_38px_rgba(14,165,233,0.45),0_0_24px_rgba(56,189,248,0.35),inset_0_1px_0_rgba(255,255,255,0.35)]',
    beamEnd: [98, 62],
  },
  {
    idx: 1,
    id: 'star',
    label: 'Cashback 200% CDI',
    sublabel: '1% ou 2,2 pts por dólar',
    detail: 'Cashback instantâneo que nunca expira e rende 200% do CDI todo dia.',
    posClass: 'right-[0%] top-[8%] sm:right-[1%] sm:top-[8%]',
    floatClass: 'animate-float-slow-alt',
    accentHex: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.24)',
    iconBg: 'from-[#fde047] via-[#f59e0b] to-[#b45309]',
    activeBorder: 'border-amber-300/85',
    activeShadow:
      'shadow-[0_14px_38px_rgba(245,158,11,0.45),0_0_24px_rgba(251,191,36,0.35),inset_0_1px_0_rgba(255,255,255,0.35)]',
    beamEnd: [362, 66],
  },
  {
    idx: 2,
    id: 'iof',
    label: 'IOF Zero',
    sublabel: 'Estorno direto na fatura',
    detail: 'Compre no exterior sem pagar mais caro: o IOF volta direto na fatura.',
    posClass: 'left-[1%] bottom-[8%] sm:left-[3%] sm:bottom-[9%]',
    floatClass: 'animate-float-slow-alt',
    accentHex: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.24)',
    iconBg: 'from-[#34d399] via-[#10b981] to-[#047857]',
    activeBorder: 'border-emerald-400/85',
    activeShadow:
      'shadow-[0_14px_38px_rgba(16,185,129,0.45),0_0_24px_rgba(52,211,153,0.35),inset_0_1px_0_rgba(255,255,255,0.35)]',
    beamEnd: [102, 246],
  },
  {
    idx: 3,
    id: 'global',
    label: 'Conta Global',
    sublabel: 'Dólar e Euro sem taxas',
    detail: 'Saldo em dólar e euro com câmbio transparente e internet grátis fora do país.',
    posClass: 'right-[0%] bottom-[6%] sm:right-[2%] sm:bottom-[8%]',
    floatClass: 'animate-float-slow',
    accentHex: '#f472b6',
    accentSoft: 'rgba(244, 114, 182, 0.26)',
    iconBg: 'from-[#f472b6] via-[#d946ef] to-[#86198f]',
    activeBorder: 'border-fuchsia-400/85',
    activeShadow:
      'shadow-[0_14px_38px_rgba(217,70,239,0.45),0_0_24px_rgba(244,114,182,0.35),inset_0_1px_0_rgba(255,255,255,0.35)]',
    beamEnd: [358, 248],
  },
];

function SatelliteIcon({
  kind,
  accentHex,
  isSelected,
}: {
  kind: AtomIconKind;
  accentHex: string;
  isSelected: boolean;
}) {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center transition-all duration-400"
      style={{
        color: accentHex,
        filter: isSelected
          ? `drop-shadow(0 0 12px ${accentHex}) drop-shadow(0 4px 14px rgba(0,0,0,0.85))`
          : `drop-shadow(0 0 6px ${accentHex}66) drop-shadow(0 4px 10px rgba(0,0,0,0.8))`,
      }}
    >
      {kind === 'plane' && (
        <svg viewBox="0 0 24 24" fill="none" className="h-[24px] w-[24px]" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 3L10 14" />
          <path d="M21 3l-7 18-4-7-7-4 18-7z" />
        </svg>
      )}
      {kind === 'star' && (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[24px] w-[24px]">
          <path d="M12 2.5l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.06l-5.7 3 1.09-6.35-4.62-4.5 6.38-.93L12 2.5z" />
        </svg>
      )}
      {kind === 'iof' && (
        <svg viewBox="0 0 24 24" fill="none" className="h-[24px] w-[24px]" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 11-3.2-6.9" />
          <path d="M21 4v5h-5" />
          <path d="M9.5 14.5l5-5" />
          <circle cx="10" cy="10" r="0.9" fill="currentColor" />
          <circle cx="14.2" cy="14.2" r="0.9" fill="currentColor" />
        </svg>
      )}
      {kind === 'global' && (
        <svg viewBox="0 0 24 24" fill="none" className="h-[24px] w-[24px]" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4.2" ry="9" />
          <path d="M3.5 9.5h17M3.5 14.5h17" />
        </svg>
      )}
    </span>
  );
}

/**
 * Compact Bradesco-inspired Orbital Atom with a luminous 3D World Globe nucleus.
 * Items progressively appear around the orbit and highlight one-by-one as you scroll.
 */
function UltravioletaWorldAtom({
  revealedCount,
  activeId,
  onSelect,
}: {
  revealedCount: number;
  activeId: AtomIconKind;
  onSelect: (id: AtomIconKind) => void;
}) {
  const activeSatellite = ATOM_SATELLITES.find((s) => s.id === activeId) ?? ATOM_SATELLITES[0];
  const hasReveal = revealedCount > 0;
  const [bx, by] = activeSatellite.beamEnd;

  return (
    <div className="mt-5">
      <div className="relative mx-auto flex h-[304px] w-full max-w-[490px] items-center justify-center sm:h-[326px] lg:mx-0">
        {/* Dynamic Ambient Nucleus Backlight Tinted to the Highlighted Item's Real Color */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[225px] w-[225px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-all duration-500"
          style={{
            background: hasReveal
              ? `radial-gradient(circle, ${activeSatellite.accentSoft} 0%, rgba(139,24,230,0.16) 46%, transparent 74%)`
              : 'radial-gradient(circle, rgba(168,56,255,0.28) 0%, rgba(104,12,184,0.12) 48%, transparent 74%)',
          }}
        />

        {/* REAL ROTATING 3D PLANET EARTH NUCLEUS + 3D PURPLE ELETROSFERA ORBITS (Back + Front Depth) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <PlanetEarthNucleus accentHex={hasReveal ? activeSatellite.accentHex : '#c66bff'} />
        </div>

        {/* Highlighted Colored Energy Beam Connecting the Earth Nucleus to the Active Benefit */}
        <svg
          aria-hidden="true"
          viewBox="0 0 460 310"
          fill="none"
          className="pointer-events-none absolute inset-0 z-[12] h-full w-full overflow-visible"
        >
          <defs>
            <filter id="electronGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {hasReveal && (
            <path
              d={`M 230 155 Q ${(230 + bx) / 2} ${by < 155 ? 115 : 195} ${bx} ${by}`}
              stroke={activeSatellite.accentHex}
              strokeOpacity="0.82"
              strokeWidth="2.2"
              strokeLinecap="round"
              filter="url(#electronGlow)"
              className="transition-all duration-500"
            />
          )}
        </svg>

        {/* 4 Clean Floating Symbol + Name Items (Zero boxes, zero dots, glow shadow highlight!) */}
        {ATOM_SATELLITES.map((sat) => {
          const isRevealed = sat.idx < revealedCount;
          const isSelected = isRevealed && sat.id === activeId;

          return (
            <div
              key={sat.id}
              className={`absolute z-20 transition-all duration-500 ease-out ${sat.posClass} ${
                isRevealed
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'pointer-events-none translate-y-4 scale-75 opacity-0'
              }`}
            >
              <button
                type="button"
                onMouseEnter={() => onSelect(sat.id)}
                onFocus={() => onSelect(sat.id)}
                onClick={() => onSelect(sat.id)}
                className={`${sat.floatClass} flex cursor-pointer items-center gap-2.5 px-1 py-1 text-left transition-all duration-400 ${
                  isSelected
                    ? 'scale-[1.12] opacity-100'
                    : 'scale-[0.94] opacity-65 hover:scale-105 hover:opacity-100'
                }`}
              >
                <SatelliteIcon kind={sat.id} accentHex={sat.accentHex} isSelected={isSelected} />
                <div className="leading-tight">
                  <span
                    className="block whitespace-nowrap text-[14px] font-extrabold tracking-tight text-white sm:text-[15px]"
                    style={{
                      textShadow: isSelected
                        ? `0 2px 12px rgba(4,1,14,0.98), 0 0 22px ${sat.accentHex}`
                        : '0 2px 10px rgba(4,1,14,0.95)',
                    }}
                  >
                    {sat.label}
                  </span>
                  <span
                    className="mt-0.5 block whitespace-nowrap text-[10.5px] font-semibold"
                    style={{
                      color: isSelected ? sat.accentHex : 'rgba(220, 206, 236, 0.72)',
                      textShadow: '0 2px 8px rgba(4,1,14,0.95)',
                    }}
                  >
                    {sat.sublabel}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Clean Shadow-Highlighted 1-Line Caption (Zero dots, zero pill clutter) */}
      <div className="mt-2 flex min-h-[28px] justify-center lg:justify-start">
        <p
          className={`text-[13.5px] font-semibold tracking-tight text-[#f5ebff] transition-all duration-400 ${
            hasReveal ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
          style={{
            textShadow: `0 2px 12px rgba(4, 1, 14, 0.95), 0 0 20px ${activeSatellite.accentHex}99`,
          }}
        >
          {activeSatellite.detail}
        </p>
      </div>
    </div>
  );
}

/**
 * Ultravioleta Mastercard Black vertical metallic card face with bright soft rim-shadow separation.
 */
function UltravioletaMetallicCard({
  isBack,
  sheenRef,
}: {
  isBack?: boolean;
  sheenRef?: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      className={`preserve-3d relative aspect-[0.63/1] ${
        isBack ? 'w-[232px] sm:w-[262px] lg:w-[280px]' : 'w-[250px] sm:w-[284px] lg:w-[306px]'
      }`}
    >
      {/* Real 3D Extruded Dark Titanium Metallic Edge Thickness */}
      {[-2, -4, -6].map((z) => (
        <div
          key={z}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px]"
          style={{
            transform: `translateZ(${z}px)`,
            background: 'linear-gradient(155deg, #6e568f 0%, #24103d 48%, #9064c9 82%, #19082c 100%)',
          }}
        />
      ))}

      <div
        className={`relative h-full w-full overflow-hidden rounded-[22px] border ${
          isBack
            ? 'border-[#ebd4ff]/30 shadow-[0_0_48px_rgba(232,202,255,0.24),0_26px_64px_rgba(0,0,0,0.75)]'
            : 'border-[#f4e4ff]/44 shadow-[0_0_62px_rgba(240,214,255,0.36),0_0_26px_rgba(255,255,255,0.18),0_34px_82px_rgba(0,0,0,0.8)]'
        }`}
        style={{ transform: 'translateZ(1px)' }}
      >
        <img
          src="/assets/card/card-base.jpg"
          alt=""
          className={`h-full w-full object-cover ${
            isBack
              ? 'brightness-[0.44] contrast-[1.18] saturate-[0.88]'
              : 'brightness-[0.64] contrast-[1.2] saturate-[1.06]'
          }`}
        />

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isBack
              ? 'linear-gradient(155deg, rgba(16,8,28,0.75) 0%, rgba(46,14,84,0.44) 55%, rgba(139,24,230,0.58) 100%)'
              : 'linear-gradient(162deg, rgba(14,7,24,0.78) 0%, rgba(38,14,72,0.45) 44%, rgba(139,24,230,0.74) 100%)',
          }}
        />

        {!isBack && (
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle at 38% 72%, rgba(255,255,255,0.74) 0%, rgba(226,184,255,0.34) 24%, transparent 56%)',
            }}
          />
        )}

        <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/28" />

        <div className="absolute left-[11%] top-[8.5%] flex items-center">
          <span className="h-9 w-9 rounded-full bg-zinc-400/85 shadow-inner sm:h-10 sm:w-10" />
          <span className="-ml-3.5 h-9 w-9 rounded-full bg-zinc-100/95 shadow-sm sm:h-10 sm:w-10" />
        </div>

        {!isBack && (
          <>
            <img
              src="/assets/card/chip-gold.png"
              alt=""
              className="absolute left-[11.5%] top-[24%] w-[18.5%] rounded-[5px] brightness-[1.24] contrast-[1.08] grayscale drop-shadow-[0_4px_10px_rgba(0,0,0,0.48)]"
            />
            <img
              src="/assets/card/contactless.png"
              alt=""
              className="absolute left-[33.5%] top-[26.6%] w-[8%] opacity-80 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            />
            <img
              src="/assets/card/nu-logo.png"
              alt="Nubank Ultravioleta"
              className="absolute bottom-[9%] left-[12%] w-[31%] drop-shadow-[0_4px_12px_rgba(0,0,0,0.38)]"
            />
          </>
        )}
      </div>
    </div>
  );
}

export function UltravioletaSection({ onHeaderThemeChange }: UltravioletaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardClusterRef = useRef<HTMLDivElement>(null);
  const frontCardRef = useRef<HTMLDivElement>(null);
  const backCardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const haloRingRef = useRef<SVGSVGElement>(null);

  const [revealedCount, setRevealedCount] = useState(1);
  const [activeId, setActiveId] = useState<AtomIconKind>('plane');

  const handleManualSelect = (id: AtomIconKind) => {
    setActiveId(id);
  };

  // Interactive 3D tilt + dynamic metallic specular light flare following pointer
  useEffect(() => {
    const cluster = cardClusterRef.current;
    if (!cluster || prefersReducedMotion()) return;

    const handleMove = (e: PointerEvent) => {
      const rect = cluster.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (frontCardRef.current) {
        gsap.to(frontCardRef.current, {
          rotateY: nx * 12,
          rotateX: -ny * 10,
          duration: 0.65,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (backCardRef.current) {
        gsap.to(backCardRef.current, {
          rotateY: nx * 7,
          rotateX: -ny * 6,
          x: nx * -8,
          y: ny * -6,
          duration: 0.85,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      if (sheenRef.current) {
        const sx = 46 + nx * 36;
        const sy = 56 + ny * 32;
        sheenRef.current.style.background = `radial-gradient(circle at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, rgba(255,255,255,0.78) 0%, rgba(226,184,255,0.34) 24%, transparent 56%)`;
      }
    };

    const handleLeave = () => {
      if (frontCardRef.current) {
        gsap.to(frontCardRef.current, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.9,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
      if (backCardRef.current) {
        gsap.to(backCardRef.current, {
          rotateY: 0,
          rotateX: 0,
          x: 0,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    };

    cluster.addEventListener('pointermove', handleMove);
    cluster.addEventListener('pointerleave', handleLeave);
    return () => {
      cluster.removeEventListener('pointermove', handleMove);
      cluster.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  // Sticky Scroll Choreography: progressively reveals Salas VIP -> 2,2 pts -> IOF Zero -> Conta Global!
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Flip global floating header seamlessly back to DARK mode on Ultravioleta arrival
      ScrollTrigger.create({
        trigger: section,
        start: 'top 14%',
        onEnter: () => onHeaderThemeChange('dark'),
        onLeaveBack: () => onHeaderThemeChange('light'),
      });

      if (reducedMotion) {
        setRevealedCount(4);
        setActiveId('plane');
        return;
      }

      const ids: AtomIconKind[] = ['plane', 'star', 'iof', 'global'];
      let lastCount = -1;

      // Progressive reveal across the sticky scroll track — completes cleanly BEFORE #abrir rises from bottom!
      ScrollTrigger.create({
        trigger: section,
        start: 'top 15%',
        end: () => `+=${Math.max(1, section.offsetHeight - window.innerHeight * 2.35)}`,
        invalidateOnRefresh: true,
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          const count = p < 0.02 ? 1 : Math.min(4, Math.floor(((p - 0.02) / 0.88) * 4) + 1);
          if (count !== lastCount) {
            lastCount = count;
            setRevealedCount(count);
            if (count > 0) {
              setActiveId(ids[count - 1]);
            }
          }
        },
      });

      // Dual card subtle scroll parallax & neon halo rotation
      const cardsTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.0,
        },
      });

      cardsTl
        .fromTo(
          frontCardRef.current,
          { y: 28, rotate: -6 },
          { y: -18, rotate: -2, ease: 'none' },
          0,
        )
        .fromTo(
          backCardRef.current,
          { y: 52, x: -12, rotate: 5 },
          { y: -28, x: 12, rotate: 12, ease: 'none' },
          0,
        )
        .fromTo(haloRingRef.current, { rotation: -24 }, { rotation: 42, ease: 'none' }, 0);

      // Ambient specular sheen glide across the front dark metallic card
      const sheenState = { x: 22, y: 76 };
      gsap.to(sheenState, {
        x: 68,
        y: 44,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        onUpdate: () => {
          if (sheenRef.current) {
            sheenRef.current.style.background = `radial-gradient(circle at ${sheenState.x.toFixed(1)}% ${sheenState.y.toFixed(1)}%, rgba(255,255,255,0.78) 0%, rgba(226,184,255,0.32) 24%, transparent 56%)`;
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, [onHeaderThemeChange]);

  return (
    <section
      id="ultravioleta"
      ref={sectionRef}
      aria-label="Nubank Ultravioleta Mastercard Black"
      className="relative z-20 -mt-[100vh] h-[350vh] w-full rounded-t-[36px] bg-[#04020f] text-white shadow-[0_-32px_96px_rgba(2,0,10,0.78)] sm:rounded-t-[54px]"
    >
      {/* Sticky Full-Viewport Stage While the 4 Orbiting Benefits Reveal One-by-One on Scroll */}
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden rounded-t-[36px] bg-[#04020f] sm:rounded-t-[54px]">
        {/* Brushed Dark-Titanium Ultravioleta Studio Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/assets/backgrounds/bg-ultravioleta.jpg"
            alt=""
            className="h-full w-full object-cover object-right opacity-95"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(4,2,15,0.95) 0%, rgba(4,2,15,0.78) 44%, rgba(4,2,15,0.22) 74%, rgba(4,2,15,0.34) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(4,2,15,0.55) 0%, transparent 22%, transparent 80%, rgba(4,2,15,0.72) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN — Minimalist Headline + Progressive Scroll-Revealed World Atom + CTAs */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="mb-3 text-[12.5px] font-semibold tracking-[0.02em] text-[#ebd0ff]/92">
              Nubank Ultravioleta Mastercard Black
            </p>

            <h2 className="font-display text-[clamp(2.4rem,4.5vw,3.95rem)] leading-[1.02] font-extrabold tracking-[-0.038em] text-white">
              <span className="block">O mundo</span>
              <span className="block text-[#e2b6ff]">a seu favor.</span>
            </h2>

            {/* Progressive Scroll-Revealed Orbital Atom */}
            <UltravioletaWorldAtom
              revealedCount={revealedCount}
              activeId={activeId}
              onSelect={handleManualSelect}
            />

            {/* Dual Pill CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <a
                href="#abrir"
                className="cursor-pointer rounded-full bg-gradient-to-r from-[#8b18e6] to-[#7310c4] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_10px_34px_rgba(139,24,230,0.58),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#a12eff] hover:to-[#8b18e6]"
              >
                Pedir meu Ultravioleta
              </a>
              <a
                href="#abrir"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e2b6ff]/22 bg-[#120626]/55 px-6 py-3 text-[14px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-[#c97aff]/50 hover:bg-[#1d0a3b]/68"
              >
                <span>Ver como aderir</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN — Luminous Light Back-Shadow + Neon Halo + Dual Ultravioleta Cards (No iPhone) */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div
              ref={cardClusterRef}
              className="perspective-stage relative flex h-[420px] w-full max-w-[500px] items-center justify-center sm:h-[500px]"
            >
              {/* Bright Soft Pale-Lavender / White Backlight Shadow Behind Cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[390px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[450px] sm:w-[420px]"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 72% at 48% 52%, rgba(248,236,255,0.52) 0%, rgba(214,158,255,0.32) 38%, rgba(139,24,230,0.16) 66%, transparent 80%)',
                }}
              />

              {/* Glowing Electric Ultraviolet Circular Halo Ring Behind the Dual Cards */}
              <svg
                ref={haloRingRef}
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="hero-arc-glow pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 sm:h-[430px] sm:w-[430px]"
              >
                <defs>
                  <linearGradient id="ultraHalo" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
                    <stop offset="50%" stopColor="#c678ff" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#6510b8" stopOpacity="0.18" />
                  </linearGradient>
                </defs>
                <circle
                  cx="250"
                  cy="250"
                  r="212"
                  fill="none"
                  stroke="url(#ultraHalo)"
                  strokeWidth="4.4"
                  strokeDasharray="960 390"
                  strokeLinecap="round"
                />
              </svg>

              {/* Back Overlapping Dark Ultravioleta Card */}
              <div
                ref={backCardRef}
                className="preserve-3d absolute right-[8%] top-[6%] z-10 will-change-transform sm:right-[10%]"
              >
                <UltravioletaMetallicCard isBack />
              </div>

              {/* Front Focal Dark Metallic Ultravioleta Card */}
              <div
                ref={frontCardRef}
                className="preserve-3d relative z-20 -translate-x-6 translate-y-4 will-change-transform sm:-translate-x-8"
              >
                <UltravioletaMetallicCard sheenRef={sheenRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
