import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { NavTarget } from './Header';
import { prefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

interface FinalClimaxSectionProps {
  onHeaderThemeChange: (theme: 'dark' | 'light') => void;
  onNavigate: (target: NavTarget) => void;
}

/** High-craft real 3D extruded metallic card for the floating final showcase */
export function FloatingShowcaseCard({
  variant,
}: {
  variant: 'nu-upper' | 'nu-lower' | 'ultra-vertical' | 'ultra-horizontal';
}) {
  const isUltra = variant === 'ultra-vertical' || variant === 'ultra-horizontal';
  const isVertical = variant === 'ultra-vertical';

  const sizeClass = isVertical
    ? 'aspect-[0.635/1] w-[178px] sm:w-[214px] lg:w-[244px]'
    : variant === 'nu-upper'
      ? 'aspect-[1.585/1] w-[248px] sm:w-[300px] lg:w-[348px]'
      : variant === 'nu-lower'
        ? 'aspect-[1.585/1] w-[285px] sm:w-[348px] lg:w-[404px]'
        : 'aspect-[1.585/1] w-[276px] sm:w-[338px] lg:w-[392px]';

  return (
    <div className={`preserve-3d relative ${sizeClass}`}>
      {/* Deep Floating 3D Volumetric Cast Shadow Projected Behind the Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[22px]"
        style={{
          transform: 'translate3d(0px, 34px, -36px) scale(0.96)',
          background: isUltra
            ? 'radial-gradient(ellipse 85% 85% at 50% 50%, rgba(2, 0, 8, 0.92) 0%, rgba(12, 2, 26, 0.72) 55%, transparent 100%)'
            : 'radial-gradient(ellipse 85% 85% at 50% 50%, rgba(4, 0, 14, 0.9) 0%, rgba(56, 8, 112, 0.52) 55%, transparent 100%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Luminous Soft Rim-Separation Backlight Aura (distinguishes dark cards cleanly from backdrop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[24px]"
        style={{
          transform: 'translateZ(-16px)',
          background: isUltra
            ? 'radial-gradient(circle at 50% 50%, rgba(232, 198, 255, 0.24) 0%, rgba(139, 24, 230, 0.14) 55%, transparent 80%)'
            : 'radial-gradient(circle at 50% 50%, rgba(210, 130, 255, 0.32) 0%, rgba(139, 24, 230, 0.16) 55%, transparent 80%)',
          filter: 'blur(18px)',
        }}
      />

      {/* Real 3D Extruded Metallic Card Thickness (Beveled Edge Layers) */}
      {[-2, -4, -6, -8].map((z) => (
        <div
          key={z}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[20px]"
          style={{
            transform: `translateZ(${z}px)`,
            background: isUltra
              ? 'linear-gradient(135deg, #6b538a 0%, #24103e 45%, #8f63c7 75%, #19092c 100%)'
              : 'linear-gradient(135deg, #e5a8ff 0%, #7b14d4 45%, #c77dff 78%, #470688 100%)',
            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.22)',
          }}
        />
      ))}

      {/* Front Realistic Metallic Card Face */}
      <div
        className={`relative h-full w-full overflow-hidden rounded-[20px] border ${
          isUltra ? 'border-[#ecd4ff]/38' : 'border-[#f3dcff]/48'
        }`}
        style={{
          transform: 'translateZ(1px)',
          boxShadow: isUltra
            ? '0 26px 64px rgba(2,0,10,0.85), 0 0 34px rgba(226,182,255,0.24), inset 0 1px 0 rgba(255,255,255,0.48)'
            : '0 28px 68px rgba(6,1,18,0.84), 0 0 38px rgba(176,72,255,0.42), inset 0 1px 0 rgba(255,255,255,0.62)',
        }}
      >
        {!isUltra ? (
          <>
            {/* AUTHENTIC REAL NUBANK BRUSHED METALLIC CARD PHOTOGRAPH */}
            <img
              src="/assets/card/card-front.jpg"
              alt="Cartão metálico Nubank"
              className="h-full w-full object-cover brightness-[1.03] contrast-[1.06] saturate-[1.08]"
            />
            {/* Refined Diagonal Studio Specular Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.03) 34%, rgba(255,255,255,0.28) 49%, rgba(139,24,230,0.04) 64%, rgba(12,2,28,0.26) 100%)',
              }}
            />
          </>
        ) : (
          <>
            {/* AUTHENTIC ULTRAVIOLETA MASTERCARD BLACK BRUSHED TITANIUM FINISH */}
            <img
              src="/assets/card/card-base.jpg"
              alt=""
              className="h-full w-full object-cover brightness-[0.46] contrast-[1.24] saturate-[0.82]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(134deg, rgba(14,5,28,0.74) 0%, rgba(146,56,235,0.24) 36%, rgba(255,255,255,0.38) 50%, rgba(86,20,148,0.32) 63%, rgba(6,2,16,0.84) 100%)',
              }}
            />

            {isVertical ? (
              <>
                <div className="absolute left-[11%] top-[8.5%] flex items-center">
                  <span className="h-7 w-7 rounded-full bg-zinc-400/85 shadow-inner sm:h-8 sm:w-8" />
                  <span className="-ml-3 h-7 w-7 rounded-full bg-zinc-100/95 shadow-sm sm:h-8 sm:w-8" />
                </div>
                <img
                  src="/assets/card/chip-gold.png"
                  alt=""
                  className="absolute left-[11.5%] top-[24%] w-[19%] rounded-[5px] brightness-[1.24] contrast-[1.08] grayscale drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                />
                <img
                  src="/assets/card/contactless.png"
                  alt=""
                  className="absolute left-[34%] top-[26.5%] w-[8.5%] opacity-80 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                />
                <img
                  src="/assets/card/nu-logo.png"
                  alt="Nubank Ultravioleta"
                  className="absolute bottom-[9%] left-[12%] w-[30%] drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
                />
              </>
            ) : (
              <>
                <img
                  src="/assets/card/chip-gold.png"
                  alt=""
                  className="absolute left-[10.5%] top-[36%] w-[14.5%] rounded-[5px] brightness-[1.24] contrast-[1.08] grayscale drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
                />
                <img
                  src="/assets/card/contactless.png"
                  alt=""
                  className="absolute left-[26.8%] top-[39.5%] w-[5.5%] opacity-85 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
                />
                <img
                  src="/assets/card/nu-logo.png"
                  alt="Nubank Ultravioleta"
                  className="absolute right-[10%] top-[13%] w-[17%] drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
                />
                <div className="absolute bottom-[12%] right-[10%] flex items-center">
                  <span className="h-7 w-7 rounded-full bg-zinc-400/85 shadow-inner sm:h-8 sm:w-8" />
                  <span className="-ml-3 h-7 w-7 rounded-full bg-zinc-100/95 shadow-sm sm:h-8 sm:w-8" />
                </div>
              </>
            )}
          </>
        )}

        {/* Crisp Specular Edge Bevel Rim */}
        <div className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/35" />
      </div>
    </div>
  );
}

export function FinalClimaxSection({
  onHeaderThemeChange,
  onNavigate,
}: FinalClimaxSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const ceilingShadowRef = useRef<HTMLDivElement>(null);
  const bgNuRef = useRef<HTMLDivElement>(null);
  const ribbonsLeftRef = useRef<SVGSVGElement>(null);
  const ribbonsRightRef = useRef<SVGSVGElement>(null);
  const floorGlowRef = useRef<HTMLDivElement>(null);

  const cardLeftUpperRef = useRef<HTMLDivElement>(null);
  const cardLeftLowerRef = useRef<HTMLDivElement>(null);
  const cardRightUpperRef = useRef<HTMLDivElement>(null);
  const cardRightLowerRef = useRef<HTMLDivElement>(null);

  // Subtle multi-plane cursor parallax over the final cinema stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;

    const handleMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      gsap.to(bgNuRef.current, {
        x: nx * -16,
        y: ny * -10,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(cardLeftUpperRef.current, {
        x: nx * 12,
        y: ny * 9,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(cardLeftLowerRef.current, {
        x: nx * 20,
        y: ny * 14,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(cardRightUpperRef.current, {
        x: nx * -14,
        y: ny * 10,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      gsap.to(cardRightLowerRef.current, {
        x: nx * -22,
        y: ny * 14,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    stage.addEventListener('pointermove', handleMove, { passive: true });
    return () => stage.removeEventListener('pointermove', handleMove);
  }, []);

  // Pinned progressive scroll-reveal choreography (Bradesco-inspired climax build-up!)
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const reducedMotion = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Switch floating header smoothly back to dark theme
      ScrollTrigger.create({
        trigger: track,
        start: 'top 14%',
        onEnter: () => onHeaderThemeChange('dark'),
        onLeaveBack: () => onHeaderThemeChange('light'),
      });

      if (reducedMotion) return;

      // Initial concealed states before scroll progression
      gsap.set('.climax-line', { yPercent: 115, autoAlpha: 0 });
      gsap.set('.climax-store', { y: 30, scale: 0.9, autoAlpha: 0 });
      gsap.set(bgNuRef.current, { scale: 0.86, autoAlpha: 0 });
      gsap.set([ribbonsLeftRef.current, ribbonsRightRef.current], { autoAlpha: 0, scale: 0.92 });
      gsap.set(floorGlowRef.current, { scaleX: 0.35, autoAlpha: 0 });
      gsap.set(ceilingShadowRef.current, { autoAlpha: 0.35 });

      gsap.set(cardLeftUpperRef.current, { xPercent: -85, yPercent: 35, autoAlpha: 0, scale: 0.82 });
      gsap.set(cardLeftLowerRef.current, { xPercent: -95, yPercent: 55, autoAlpha: 0, scale: 0.82 });
      gsap.set(cardRightUpperRef.current, { xPercent: 85, yPercent: -28, autoAlpha: 0, scale: 0.82 });
      gsap.set(cardRightLowerRef.current, { xPercent: 95, yPercent: 45, autoAlpha: 0, scale: 0.82 });

      // Master pinned progressive build-up timeline (0 -> 100 units)
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          pin: stage,
          scrub: 0.95,
          anticipatePin: 1,
        },
      });

      // STEP 1 (0..24): Reflective horizon floor lights up + giant blurred NU emblem rises in the fog
      tl.to(floorGlowRef.current, { scaleX: 1, autoAlpha: 1, duration: 22 }, 0);
      tl.to(bgNuRef.current, { scale: 1, autoAlpha: 1, duration: 26 }, 4);

      // STEP 2 (16..44): Glowing neon-purple silk ribbons sweep in + 3-line headline clips up progressively
      tl.to(
        [ribbonsLeftRef.current, ribbonsRightRef.current],
        { autoAlpha: 1, scale: 1, duration: 24 },
        14,
      );
      tl.to('.climax-line', { yPercent: 0, autoAlpha: 1, stagger: 5, duration: 16 }, 18);

      // STEP 3 (40..60): App Store & Google Play glossy white pills emerge
      tl.to('.climax-store', { y: 0, scale: 1, autoAlpha: 1, stagger: 4, duration: 16 }, 40);

      // STEP 4 (52..92): All 4 floating metallic 3D cards bank smoothly into the scene + ceiling shadow deepens!
      tl.to(
        cardLeftUpperRef.current,
        { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 22 },
        52,
      );
      tl.to(
        cardRightUpperRef.current,
        { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 22 },
        58,
      );
      tl.to(
        cardLeftLowerRef.current,
        { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 24 },
        64,
      );
      tl.to(
        cardRightLowerRef.current,
        { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 24 },
        70,
      );

      // Final velvety overhead ceiling shadow settles dramatically across the top edge
      tl.to(ceilingShadowRef.current, { autoAlpha: 1, duration: 24 }, 72);
    }, track);

    return () => ctx.revert();
  }, [onHeaderThemeChange]);

  return (
    <div className="relative -mt-6 w-full sm:-mt-8">
      {/* PINNED PROGRESSIVE CINEMA SHOWCASE TRACK */}
      <section
        ref={trackRef}
        aria-label="Seu futuro roxinho começa agora"
        className="relative h-[230vh] w-full rounded-t-[36px] bg-[#05020f] sm:h-[260vh] sm:rounded-t-[56px]"
      >
        <div
          ref={stageRef}
          className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-t-[36px] text-white sm:rounded-t-[56px]"
          style={{
            background:
              'radial-gradient(ellipse 88% 72% at 50% 48%, #340866 0%, #14042b 48%, #05020f 100%)',
          }}
        >
          {/* Ambient Orchid-Violet Volumetric Backlights */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-[6%] top-[6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(182,72,255,0.42)_0%,rgba(139,24,230,0.14)_46%,transparent_72%)] blur-3xl lg:h-[560px] lg:w-[560px]" />
            <div className="absolute -right-[6%] bottom-[8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.38)_0%,rgba(104,12,184,0.14)_48%,transparent_74%)] blur-3xl lg:h-[580px] lg:w-[580px]" />
          </div>

          {/* GIANT SOFTLY BLURRED `NU` MONUMENT DEEP BEHIND THE TEXT */}
          <div
            ref={bgNuRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center will-change-transform"
          >
            <span
              className="nu-logo-mask block h-[320px] w-[560px] bg-gradient-to-b from-[#a855f7]/35 via-[#7e22ce]/28 to-[#3b0764]/10 sm:h-[440px] sm:w-[780px] lg:h-[540px] lg:w-[960px]"
              style={{ filter: 'blur(20px)' }}
            />
          </div>

          {/* LUMINOUS SILK-GLASS NEON-PURPLE LIGHT RIBBONS — LEFT */}
          <svg
            ref={ribbonsLeftRef}
            aria-hidden="true"
            viewBox="0 0 520 760"
            fill="none"
            className="pointer-events-none absolute -left-8 top-0 z-[4] h-full w-[320px] sm:w-[440px] lg:w-[540px]"
          >
            <defs>
              <linearGradient id="silkLeftFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f0abfc" stopOpacity="0.45" />
                <stop offset="45%" stopColor="#a855f7" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#581c87" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="silkLeftEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#e879f9" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M -40 -20 C 190 40, 290 190, 80 390 C -30 495, 10 640, 140 770 L -60 770 Z"
              fill="url(#silkLeftFill)"
            />
            <path
              d="M 240 -20 C 60 120, 10 290, 110 470 C 185 600, 110 695, 30 760"
              stroke="url(#silkLeftEdge)"
              strokeWidth="2.8"
              style={{ filter: 'drop-shadow(0 0 12px rgba(232,121,249,0.9))' }}
            />
            <path
              d="M 155 -20 C 10 130, -30 280, 62 455 C 125 575, 58 680, -20 750"
              stroke="url(#silkLeftEdge)"
              strokeWidth="1.6"
              opacity="0.72"
            />
          </svg>

          {/* LUMINOUS SILK-GLASS NEON-PURPLE LIGHT RIBBONS — RIGHT */}
          <svg
            ref={ribbonsRightRef}
            aria-hidden="true"
            viewBox="0 0 520 760"
            fill="none"
            className="pointer-events-none absolute -right-8 top-0 z-[4] h-full w-[320px] sm:w-[440px] lg:w-[540px]"
          >
            <defs>
              <linearGradient id="silkRightFill" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f0abfc" stopOpacity="0.42" />
                <stop offset="50%" stopColor="#9333ea" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="silkRightEdge" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#c084fc" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#6b21a8" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M 560 0 C 370 110, 320 290, 445 480 C 520 595, 450 695, 340 770 L 580 770 Z"
              fill="url(#silkRightFill)"
            />
            <path
              d="M 530 20 C 380 140, 355 295, 440 465 C 500 585, 430 685, 330 760"
              stroke="url(#silkRightEdge)"
              strokeWidth="2.8"
              style={{ filter: 'drop-shadow(0 0 12px rgba(216,180,254,0.9))' }}
            />
            <path
              d="M 545 110 C 425 225, 405 360, 475 510 C 515 595, 465 685, 395 760"
              stroke="url(#silkRightEdge)"
              strokeWidth="1.6"
              opacity="0.72"
            />
          </svg>

          {/* REFLECTIVE WET-GLASS STUDIO HORIZON FLOOR */}
          <div
            ref={floorGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[22vh] min-h-[140px]"
          >
            {/* Glowing Horizon Crest Line */}
            <div
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 2%, rgba(192,132,252,0.5) 20%, rgba(255,255,255,0.95) 50%, rgba(192,132,252,0.5) 80%, transparent 98%)',
                boxShadow: '0 0 28px 6px rgba(192, 68, 255, 0.72), 0 0 64px 12px rgba(130, 10, 209, 0.5)',
              }}
            />
            {/* Reflective Obsidian-Violet Studio Floor Surface */}
            <div
              className="h-full w-full"
              style={{
                background:
                  'radial-gradient(ellipse 68% 95% at 50% 0%, rgba(168,85,247,0.44) 0%, rgba(88,28,135,0.28) 42%, rgba(10,3,22,0.96) 100%)',
              }}
            />
          </div>

          {/* =================================================================
              4 FLOATING 3D METALLIC CARDS (2 Nu Metal Left + 2 Ultravioleta Right)
             ================================================================= */}
          {/* Left Upper Card — Nu Metal */}
          <div
            ref={cardLeftUpperRef}
            className="pointer-events-none absolute left-[2%] top-[34%] z-[14] hidden will-change-transform md:block lg:left-[5%] lg:top-[35%]"
          >
            <div className="animate-float-slow">
              <div
                style={{
                  transform: 'perspective(1100px) rotateY(28deg) rotateX(6deg) rotateZ(12deg)',
                }}
              >
                <FloatingShowcaseCard variant="nu-upper" />
              </div>
            </div>
          </div>

          {/* Left Lower Hero Card — Nu Metal */}
          <div
            ref={cardLeftLowerRef}
            className="pointer-events-none absolute bottom-[11%] left-[1%] z-[16] hidden will-change-transform md:block lg:bottom-[12%] lg:left-[2.5%]"
          >
            <div className="animate-float-slow-alt">
              <div
                style={{
                  transform: 'perspective(1100px) rotateY(24deg) rotateX(-5deg) rotateZ(8deg)',
                }}
              >
                <FloatingShowcaseCard variant="nu-lower" />
              </div>
            </div>
          </div>

          {/* Right Upper Card — Vertical Ultravioleta Black */}
          <div
            ref={cardRightUpperRef}
            className="pointer-events-none absolute right-[3%] top-[13%] z-[14] hidden will-change-transform md:block lg:right-[6%] lg:top-[13%]"
          >
            <div className="animate-float-slow-alt">
              <div
                style={{
                  transform: 'perspective(1100px) rotateY(-26deg) rotateX(8deg) rotateZ(14deg)',
                }}
              >
                <FloatingShowcaseCard variant="ultra-vertical" />
              </div>
            </div>
          </div>

          {/* Right Lower Hero Card — Horizontal Ultravioleta Black */}
          <div
            ref={cardRightLowerRef}
            className="pointer-events-none absolute bottom-[15%] right-[1.5%] z-[16] hidden will-change-transform md:block lg:bottom-[17%] lg:right-[3%]"
          >
            <div className="animate-float-slow">
              <div
                style={{
                  transform: 'perspective(1100px) rotateY(-24deg) rotateX(-4deg) rotateZ(-13deg)',
                }}
              >
                <FloatingShowcaseCard variant="ultra-horizontal" />
              </div>
            </div>
          </div>

          {/* CENTER EDITORIAL HEADLINE + STORE BUTTONS */}
          <div className="relative z-20 mx-auto flex max-w-[820px] flex-col items-center px-6 text-center">
            <h2 className="font-display text-[clamp(2.85rem,6.8vw,5.75rem)] leading-[1.01] font-extrabold tracking-[-0.04em] drop-shadow-[0_14px_38px_rgba(8,2,20,0.72)]">
              <span className="clip-mask">
                <span
                  className="climax-line block bg-clip-text pb-0.5 text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #ffffff 0%, #ffffff 46%, #f0dbff 100%)',
                  }}
                >
                  Seu futuro
                </span>
              </span>
              <span className="clip-mask">
                <span
                  className="climax-line block bg-clip-text pb-0.5 text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #f3dfff 0%, #dcb0ff 44%, #be74ff 78%, #e4c4ff 100%)',
                  }}
                >
                  roxinho
                </span>
              </span>
              <span className="clip-mask">
                <span
                  className="climax-line block bg-clip-text pb-1.5 text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(168deg, #d79aff 0%, #a83dff 38%, #f0d4ff 56%, #8b18e6 78%, #630bb2 100%)',
                  }}
                >
                  começa agora.
                </span>
              </span>
            </h2>

            {/* Store Pill Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-12">
              <a
                href="#topo"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('topo');
                }}
                className="climax-store inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[#120a1c] shadow-[0_16px_42px_rgba(8,2,22,0.55),0_0_24px_rgba(216,180,254,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(8,2,22,0.68),0_0_32px_rgba(232,121,249,0.5)]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
                  <path d="M16.36 12.64c-.02-2.16 1.76-3.2 1.84-3.25-1-1.46-2.56-1.66-3.11-1.68-1.32-.14-2.58.78-3.25.78-.67 0-1.71-.76-2.82-.74-1.45.02-2.79.84-3.54 2.14-1.51 2.62-.39 6.5 1.08 8.62.72 1.04 1.58 2.2 2.71 2.16 1.09-.04 1.5-.7 2.82-.7 1.31 0 1.68.7 2.83.68 1.17-.02 1.91-1.06 2.62-2.1.83-1.2 1.17-2.37 1.19-2.43-.03-.01-2.34-.9-2.37-3.48zM14.23 6.26c.6-.73 1-1.74.89-2.76-.86.03-1.9.57-2.52 1.3-.55.64-1.04 1.67-.91 2.66.96.08 1.94-.48 2.54-1.2z" />
                </svg>
                <span className="text-[15.5px] font-bold tracking-tight">App Store</span>
              </a>

              <a
                href="#topo"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('topo');
                }}
                className="climax-store inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[#120a1c] shadow-[0_16px_42px_rgba(8,2,22,0.55),0_0_24px_rgba(216,180,254,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(8,2,22,0.68),0_0_32px_rgba(232,121,249,0.5)]"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
                  <path fill="#00d2ff" d="M3.6 2.4c-.36.38-.58.96-.58 1.72v15.76c0 .76.22 1.34.58 1.72l.1.09 8.83-8.83v-.21L3.7 2.31l-.1.09z" />
                  <path fill="#00f076" d="M15.48 15.8l-2.95-2.95v-.21l2.95-2.95.07.04 3.49 1.98c1 .57 1 1.5 0 2.06l-3.49 1.98-.07.05z" />
                  <path fill="#ff3a44" d="M15.55 15.75L12.53 12.7 3.6 21.63c.33.35.88.39 1.5.04l10.45-5.92z" />
                  <path fill="#ffc900" d="M15.55 9.75L5.1 3.83c-.62-.35-1.17-.31-1.5.04l8.93 8.93 3.02-3.05z" />
                </svg>
                <span className="text-[15.5px] font-bold tracking-tight">Google Play</span>
              </a>
            </div>
          </div>

          {/* DRAMATIC OVERHEAD CEILING SHADOW ("sombra do teto") */}
          <div
            ref={ceilingShadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[25] h-[34vh]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(4, 1, 10, 0.94) 0%, rgba(7, 2, 16, 0.68) 32%, rgba(12, 4, 28, 0.24) 68%, transparent 100%)',
            }}
          />
        </div>
      </section>

      {/* SLEEK DARK ROUNDED FOOTER ANCHORED AT THE VERY BOTTOM */}
      <footer className="relative z-30 -mt-8 rounded-t-[28px] border-t border-[#e2b6ff]/[0.09] bg-[#04020c] px-6 py-9 text-zinc-400 shadow-[0_-18px_50px_rgba(2,0,10,0.72)] sm:rounded-t-[40px] sm:px-12 sm:py-10">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-6 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate('topo')}
            className="cursor-pointer transition-opacity hover:opacity-80"
            aria-label="Voltar ao topo"
          >
            <img
              src="/assets/card/nu-logo.png"
              alt="Nubank"
              className="h-6 w-auto object-contain"
            />
          </button>

          <ul className="flex flex-wrap items-center justify-center gap-6 text-[13px] font-medium text-zinc-300/85">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('conta')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Conta
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('camadas')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Cartão
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('ultravioleta')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Ultravioleta
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('abrir')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Abrir
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('app')}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Ajuda
              </button>
            </li>
          </ul>

          <p className="text-[12.5px] text-zinc-500">© 2027 Nubank</p>
        </div>
      </footer>
    </div>
  );
}
