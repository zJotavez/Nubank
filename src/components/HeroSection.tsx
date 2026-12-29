import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { HeroSceneState } from '../types/hero';
import type { NavTarget } from './Header';
import { prefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  sceneStateRef: React.MutableRefObject<HeroSceneState>;
  headerRef: React.RefObject<HTMLElement | null>;
  onJumpToHeroProgress: (progress: number) => void;
  onNavigate: (target: NavTarget) => void;
}

export function HeroSection({
  sceneStateRef,
  headerRef,
  onJumpToHeroProgress,
  onNavigate,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const preloaderLogoRef = useRef<HTMLImageElement>(null);

  const beatIntroRef = useRef<HTMLDivElement>(null);
  const beat01Ref = useRef<HTMLDivElement>(null);
  const beat02Ref = useRef<HTMLDivElement>(null);
  const beat03Ref = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const arcTrackRef = useRef<HTMLDivElement>(null);
  const arcSvgRef = useRef<SVGSVGElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const rightGlowRef = useRef<HTMLDivElement>(null);

  // Subtle background studio pointer parallax
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          x: nx * -14,
          y: ny * -10,
          duration: 1.15,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Master GSAP Hero choreography (Parte 1)
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reducedMotion = prefersReducedMotion();
    const state = sceneStateRef.current;

    const ctx = gsap.context(() => {
      gsap.set([beat01Ref.current, beat02Ref.current, beat03Ref.current], {
        autoAlpha: 0,
      });
      gsap.set('.beat-clip-line', { yPercent: 112 });
      gsap.set('.beat-pill', { autoAlpha: 0, y: 12 });

      if (reducedMotion) {
        if (preloaderRef.current) preloaderRef.current.style.display = 'none';
        Object.assign(state, {
          intro: 1,
          cardOpacity: 1,
        });
      } else {
        // 1. PURPLE CURTAIN PRELOADER -> HERO ENTRANCE
        const introTl = gsap.timeline();

        introTl
          .fromTo(
            preloaderLogoRef.current,
            { scale: 0.92, opacity: 0.85 },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out' },
          )
          .to(
            preloaderRef.current,
            {
              yPercent: -100,
              duration: 0.88,
              ease: 'power4.inOut',
              onComplete: () => {
                if (preloaderRef.current) preloaderRef.current.style.display = 'none';
              },
            },
            0.52,
          )
          .to(
            state,
            {
              intro: 1,
              duration: 1.25,
              ease: 'power3.out',
            },
            0.66,
          )
          .from(
            headerRef.current,
            {
              y: -26,
              autoAlpha: 0,
              duration: 0.7,
              ease: 'power3.out',
            },
            0.78,
          )
          .from(
            '.hero-clip-line',
            { yPercent: 112, duration: 0.85, stagger: 0.1, ease: 'power4.out' },
            0.84,
          )
          .from(
            '.hero-fade',
            { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
            1.02,
          );
      }

      // 2. MASTER PINNED SCROLL TIMELINE (0 -> 100 units)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.05,
          pin: stage,
          anticipatePin: 1,
          onUpdate: (self) => {
            state.progress = self.progress;
          },
        },
      });

      const showBeat = (beatEl: HTMLDivElement | null, at: number) => {
        if (!beatEl) return;
        const pill = beatEl.querySelector('.beat-pill');
        const lines = beatEl.querySelectorAll('.beat-clip-line');
        tl.set(beatEl, { autoAlpha: 1 }, at);
        tl.to(pill, { autoAlpha: 1, y: 0, duration: 4.5, ease: 'power2.out' }, at);
        tl.to(
          lines,
          { yPercent: 0, duration: 6.5, stagger: 1.2, ease: 'power3.out' },
          at + 0.6,
        );
      };

      const hideBeat = (beatEl: HTMLDivElement | null, at: number) => {
        if (!beatEl) return;
        const pill = beatEl.querySelector('.beat-pill');
        const lines = beatEl.querySelectorAll('.beat-clip-line');
        tl.to(
          lines,
          { yPercent: -115, duration: 5.5, stagger: 0.7, ease: 'power2.in' },
          at,
        );
        tl.to(pill, { autoAlpha: 0, y: -10, duration: 4, ease: 'power2.in' }, at);
        tl.set(beatEl, { autoAlpha: 0 }, at + 6);
      };

      // PHASE 0 -> 1: Header hides, Hero exits, edge spin into Beat 01
      tl.to(headerRef.current, { y: -34, autoAlpha: 0, duration: 5.5, ease: 'power2.in' }, 0.5);
      tl.to(scrollHintRef.current, { autoAlpha: 0, y: 12, duration: 5, ease: 'power2.out' }, 0.5);
      tl.to(beatIntroRef.current, { autoAlpha: 0, y: -24, duration: 8, ease: 'power2.inOut' }, 1.5);

      tl.to(
        state,
        {
          rotationY: Math.PI * 2 - 0.3,
          rotationX: 0.04,
          rotationZ: 0,
          cardScale: 1.15,
          echoStrength: 0.78,
          specularSweep: 0.35,
          duration: 18,
          ease: 'power2.inOut',
        },
        2,
      );

      // Luminous neon arc sweeps dramatically down-right underneath the card
      tl.to(
        arcSvgRef.current,
        { rotation: 102, scale: 1.04, duration: 18, ease: 'power1.inOut' },
        2,
      );

      showBeat(beat01Ref.current, 12);
      hideBeat(beat01Ref.current, 24);

      // PHASE 2: FULL-SCREEN ORDERED 2-ROW 3D HARDWARE EXPLODED BLUEPRINT (100% LEVEL & ZERO OVERLAP!)
      tl.to(
        state,
        {
          centerGlide: 1,
          cardOffsetY: 0.04,
          rotationY: Math.PI * 2,
          rotationX: 0,
          rotationZ: 0,
          cardScale: 0.72,
          echoStrength: 0,
          explode: 1,
          popChip: 1,
          popContactless: 1,
          popNuLogo: 1,
          popMastercard: 1,
          popBackStripe: 1,
          specularSweep: -0.1,
          duration: 14,
          ease: 'power2.out',
        },
        27,
      );

      tl.to(state, { calloutOpacity: 1, duration: 5.5, ease: 'power2.out' }, 36);
      tl.to(state, { calloutOpacity: 0, duration: 4.5, ease: 'power2.in' }, 51);

      tl.to(arcTrackRef.current, { left: '50%', duration: 12, ease: 'power2.out' }, 27);
      tl.to(
        arcSvgRef.current,
        { rotation: 175, opacity: 0.28, scale: 1.2, duration: 14, ease: 'power1.inOut' },
        27,
      );

      showBeat(beat02Ref.current, 31);
      hideBeat(beat02Ref.current, 50);

      // PHASE 3: PROGRESSIVE COMPONENT REASSEMBLY -> RIGHT STAGE + FULL 360° HEROIC SHOWCASE
      tl.to(state, { explode: 0, duration: 10, ease: 'power3.inOut' }, 54);
      tl.to(state, { popBackStripe: 0, duration: 8, ease: 'power3.out' }, 54.5);
      tl.to(state, { popChip: 0, duration: 8, ease: 'power3.out' }, 56);
      tl.to(state, { popContactless: 0, duration: 7.5, ease: 'power3.out' }, 57.5);
      tl.to(state, { popNuLogo: 0, duration: 7.5, ease: 'power3.out' }, 58.5);
      tl.to(state, { popMastercard: 0, duration: 7.5, ease: 'power3.out' }, 59.5);
      tl.to(
        state,
        {
          centerGlide: 0,
          cardOffsetY: 0,
          cardScale: 1.16,
          echoStrength: 0.72,
          duration: 11,
          ease: 'power2.inOut',
        },
        55,
      );

      tl.to(arcTrackRef.current, { left: '72%', duration: 11, ease: 'power2.inOut' }, 55);
      tl.to(
        arcSvgRef.current,
        { rotation: 242, opacity: 0.9, scale: 1.0, duration: 14, ease: 'power2.inOut' },
        55,
      );

      showBeat(beat03Ref.current, 60);

      tl.to(
        state,
        {
          rotationY: Math.PI * 4 - 0.12,
          rotationX: 0.05,
          rotationZ: -0.04,
          cardScale: 1.18,
          specularSweep: 0.45,
          duration: 24,
          ease: 'power1.inOut',
        },
        62,
      );

      hideBeat(beat03Ref.current, 78);

      // PHASE 4: CENTER STAGE GLIDE + HEROIC FULL-SIZE SHOWCASE
      tl.to(
        state,
        {
          centerGlide: 1,
          cardOffsetX: 0,
          cardOffsetY: 0,
          cardOpacity: 1,
          rotationY: Math.PI * 4 + 0.04,
          rotationX: 0.03,
          rotationZ: -0.05,
          cardScale: 1.24,
          echoStrength: 0.65,
          duration: 14,
          ease: 'power2.inOut',
        },
        83,
      );

      tl.to(arcTrackRef.current, { left: '50%', duration: 14, ease: 'power2.inOut' }, 83);
      tl.to(
        arcSvgRef.current,
        { rotation: 295, opacity: 0.72, scale: 1.0, duration: 14, ease: 'power2.inOut' },
        83,
      );
      tl.to(
        rightGlowRef.current,
        { xPercent: -26, scale: 1.18, opacity: 0.98, duration: 14, ease: 'power2.inOut' },
        83,
      );

      tl.to(state, { specularFlare: 1, specularSweep: 0.05, duration: 5.5, ease: 'power2.out' }, 89);
      tl.to(
        state,
        { specularFlare: 0.1, specularSweep: -0.25, duration: 5.5, ease: 'power2.inOut' },
        94.5,
      );
    }, section);

    return () => ctx.revert();
  }, [sceneStateRef, headerRef]);

  return (
    <>
      {/* Fullscreen Nubank Obsidian-Orchid Curtain Preloader */}
      <div
        ref={preloaderRef}
        aria-hidden="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,#8b18e6_0%,#5c0aa6_56%,#17042b_100%)] will-change-transform"
      >
        <img
          ref={preloaderLogoRef}
          src="/assets/card/nu-logo.png"
          alt=""
          className="h-14 w-auto object-contain sm:h-16"
        />
      </div>

      <section
        id="topo"
        ref={sectionRef}
        aria-label="Hero interativa do cartão metálico Nubank"
        className="relative z-[1] h-[420vh] w-full sm:h-[450vh] lg:h-[480vh]"
      >
        <div
          ref={stageRef}
          className="relative h-screen w-full overflow-hidden bg-[#060210]"
        >
          {/* New Hero Frosted-Glass Obsidian Studio Background */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              ref={heroBgRef}
              src="/assets/backgrounds/bg-hero.jpg"
              alt=""
              aria-hidden="true"
              className="h-full w-full scale-[1.06] object-cover object-[72%_center] opacity-95 will-change-transform sm:object-right"
            />
            {/* Directional Obsidian Scrim on Left for Effortless Editorial Contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(6,2,16,0.92) 0%, rgba(6,2,16,0.68) 38%, rgba(6,2,16,0.18) 68%, rgba(6,2,16,0.28) 100%)',
              }}
            />
            {/* Top & Bottom Atmospheric Vignette */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,2,16,0.52) 0%, transparent 24%, transparent 78%, rgba(6,2,16,0.78) 100%)',
              }}
            />
            {/* Subtle Ambient Orchid Backlight Behind 3D Card */}
            <div
              ref={rightGlowRef}
              className="absolute right-[2%] top-[10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(168,56,255,0.24)_0%,rgba(115,16,196,0.1)_46%,transparent_72%)] blur-3xl lg:h-[680px] lg:w-[680px]"
            />
          </div>

          {/* Luminous Orchid-White Sweeping Circular Arc Behind the 3D Card */}
          <div
            ref={arcTrackRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[67%] z-[5] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 sm:h-[390px] sm:w-[390px] lg:left-[72%] lg:top-1/2 lg:h-[460px] lg:w-[460px]"
          >
            <svg
              ref={arcSvgRef}
              viewBox="0 0 560 560"
              className="hero-arc-glow h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="nuNeonArc" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f6e3ff" stopOpacity="0.98" />
                  <stop offset="40%" stopColor="#cf78ff" stopOpacity="0.92" />
                  <stop offset="76%" stopColor="#8b18e6" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#4c0a8a" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              {/* Faint secondary architectural guide circle */}
              <circle
                cx="280"
                cy="280"
                r="242"
                fill="none"
                stroke="rgba(226, 182, 255, 0.16)"
                strokeWidth="1.2"
              />
              {/* Main luminous orchid sweeping arc */}
              <circle
                cx="280"
                cy="280"
                r="242"
                fill="none"
                stroke="url(#nuNeonArc)"
                strokeWidth="5.4"
                strokeDasharray="680 860"
                strokeDashoffset="-30"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Editorial Left Column (Hero + Masked Scroll Beats 01, 02, 03) */}
          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1220px] flex-col justify-start px-6 pt-24 sm:px-10 sm:pt-28 lg:justify-center lg:pt-0">
            <div className="relative max-w-[540px] lg:max-w-[560px]">
              {/* BEAT 0: Initial Hero */}
              <div ref={beatIntroRef} className="relative">
                <h1 className="font-display text-[clamp(2.65rem,5.6vw,4.9rem)] leading-[1.02] font-extrabold tracking-[-0.038em] text-white">
                  <span className="clip-mask">
                    <span className="hero-clip-line block">Menos burocracia.</span>
                  </span>
                  <span className="clip-mask">
                    <span className="hero-clip-line block">
                      Mais <em className="not-italic text-[#e2b6ff]">controle.</em>
                    </span>
                  </span>
                </h1>

                <p className="hero-fade mt-5 max-w-[460px] text-[15.5px] leading-[1.6] text-[#dfd1ec]/85 sm:text-[16.5px]">
                  Conta digital gratuita, cartão sem anuidade e Pix grátis 24h. Resolva toda a sua
                  vida financeira pelo app, sem filas e sem taxas escondidas.
                </p>

                <div className="hero-fade mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('abrir')}
                    className="cursor-pointer rounded-full bg-gradient-to-r from-[#8b18e6] to-[#7310c4] px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_10px_34px_rgba(139,24,230,0.55),inset_0_1px_0_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#a12eff] hover:to-[#8b18e6]"
                  >
                    Abrir minha conta
                  </button>

                  <button
                    type="button"
                    onClick={() => onJumpToHeroProgress(0.45)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e2b6ff]/22 bg-[#160929]/45 px-6 py-3.5 text-[14.5px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-[#e2b6ff]/50 hover:bg-[#230f3d]/60"
                  >
                    <span>Conhecer o cartão</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </button>
                </div>
              </div>

              {/* BEAT 01 */}
              <div
                ref={beat01Ref}
                className="pointer-events-none invisible absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0"
              >
                <span className="beat-pill mb-5 inline-flex items-center justify-center rounded-full bg-[#8b18e6] px-3.5 py-1 text-[12px] font-bold tracking-[0.04em] text-white shadow-[0_0_22px_rgba(139,24,230,0.68)]">
                  01
                </span>
                <h2 className="font-display text-[clamp(2.4rem,4.9vw,4.35rem)] leading-[1.03] font-extrabold tracking-[-0.036em] text-white">
                  <span className="clip-mask">
                    <span className="beat-clip-line block">Cartão de crédito</span>
                  </span>
                  <span className="clip-mask">
                    <span className="beat-clip-line block text-[#e2b6ff]">zero anuidade.</span>
                  </span>
                </h2>
              </div>

              {/* BEAT 03 */}
              <div
                ref={beat03Ref}
                className="pointer-events-none invisible absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0"
              >
                <span className="beat-pill mb-5 inline-flex items-center justify-center rounded-full bg-[#8b18e6] px-3.5 py-1 text-[12px] font-bold tracking-[0.04em] text-white shadow-[0_0_22px_rgba(139,24,230,0.68)]">
                  03
                </span>
                <h2 className="font-display text-[clamp(2.4rem,4.9vw,4.35rem)] leading-[1.03] font-extrabold tracking-[-0.036em] text-white">
                  <span className="clip-mask">
                    <span className="beat-clip-line block">Limite e fatura</span>
                  </span>
                  <span className="clip-mask">
                    <span className="beat-clip-line block">
                      na <em className="not-italic text-[#e2b6ff]">sua mão.</em>
                    </span>
                  </span>
                </h2>
              </div>
            </div>
          </div>

          {/* BEAT 02 — Full-Width Centered Compact Header Safely Inside Top Margin */}
          <div
            ref={beat02Ref}
            className="pointer-events-none invisible absolute inset-x-0 top-6 z-20 flex flex-col items-center px-6 text-center opacity-0 sm:top-8"
          >
            <span className="beat-pill mb-1.5 text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#e2b6ff] drop-shadow-[0_2px_16px_rgba(168,56,255,0.85)]">
              02 Segurança e tecnologia
            </span>
            <h2 className="font-display text-[clamp(1.65rem,3vw,2.65rem)] leading-[1.06] font-extrabold tracking-[-0.036em] text-white">
              <span className="clip-mask">
                <span className="beat-clip-line block">
                  Proteção real em cada <em className="not-italic text-[#e2b6ff]">compra.</em>
                </span>
              </span>
            </h2>
          </div>

          {/* Minimalist Bottom-Center Scroll Pill */}
          <div
            ref={scrollHintRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
          >
            <div className="flex h-9 w-[22px] justify-center rounded-full border border-white/25 pt-2">
              <span className="animate-scroll-dot h-2 w-[2.5px] rounded-full bg-white/80" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
