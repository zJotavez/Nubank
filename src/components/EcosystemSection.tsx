import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import type { HeroSceneState } from '../types/hero';
import { prefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

interface EcosystemSectionProps {
  sceneStateRef: React.MutableRefObject<HeroSceneState>;
  headerRef: React.RefObject<HTMLElement | null>;
  lenisRef: React.MutableRefObject<Lenis | null>;
  onHeaderThemeChange: (theme: 'dark' | 'light') => void;
}

interface TabMeta {
  num: string;
  label: string;
  title: string;
  description: string;
}

const APP_TABS: TabMeta[] = [
  {
    num: '01',
    label: 'Pix',
    title: 'Pix grátis, a qualquer hora',
    description: 'Envie, receba e parcele no Pix em segundos, 24h por dia, sem pagar nenhuma taxa.',
  },
  {
    num: '02',
    label: 'Caixinhas',
    title: 'Seu dinheiro rendendo todo dia',
    description:
      'Separe sua reserva, viagem e planos com rendimento automático acima da poupança.',
  },
  {
    num: '03',
    label: 'Cartão',
    title: 'Cartão sem anuidade na sua mão',
    description: 'Acompanhe compras em tempo real, gere cartões virtuais e ajuste o limite na hora.',
  },
  {
    num: '04',
    label: 'Atendimento',
    title: 'Atendimento humano 24h',
    description: 'Sem filas ou ligações: fale com a gente pelo chat direto no app sempre que precisar.',
  },
];

type MarqueeIcon =
  | 'chart'
  | 'pix'
  | 'card'
  | 'shield'
  | 'phone'
  | 'store'
  | 'crypto'
  | 'plane';

interface MarqueeItem {
  text: string;
  solid?: boolean;
  icon: MarqueeIcon;
}

const ROW_1: MarqueeItem[] = [
  { text: 'Investimentos', icon: 'chart' },
  { text: 'Pix', solid: true, icon: 'pix' },
  { text: 'Cartão', icon: 'card' },
  { text: 'Investimentos', icon: 'chart' },
  { text: 'Pix', solid: true, icon: 'pix' },
  { text: 'Cartão', icon: 'card' },
];

const ROW_2: MarqueeItem[] = [
  { text: 'Seguros', icon: 'shield' },
  { text: 'NuCel', solid: true, icon: 'phone' },
  { text: 'Caixinhas', icon: 'chart' },
  { text: 'Seguros', icon: 'shield' },
  { text: 'NuCel', solid: true, icon: 'phone' },
  { text: 'Caixinhas', icon: 'chart' },
];

const ROW_3: MarqueeItem[] = [
  { text: 'Conta PJ', solid: true, icon: 'store' },
  { text: 'Cripto', icon: 'crypto' },
  { text: 'Nu Viagens', solid: true, icon: 'plane' },
  { text: 'Conta PJ', solid: true, icon: 'store' },
  { text: 'Cripto', icon: 'crypto' },
  { text: 'Nu Viagens', solid: true, icon: 'plane' },
];

function MarqueeTileIcon({ kind }: { kind: MarqueeIcon }) {
  return (
    <span className="inline-flex h-[clamp(3.3rem,7vw,6.2rem)] w-[clamp(3.3rem,7vw,6.2rem)] shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br from-[#9824f5] via-[#8b18e6] to-[#680cb8] text-white shadow-[0_14px_30px_rgba(123,15,214,0.3),inset_0_1px_0_rgba(255,255,255,0.34)] sm:rounded-[26px]">
      {kind === 'chart' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[46%] w-[46%]" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 18l6-6 4 4 8-8" />
          <path d="M18 8h5v5" />
          <path d="M4 22h20" />
        </svg>
      )}
      {kind === 'pix' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[48%] w-[48%]" stroke="currentColor" strokeWidth="2.2">
          <rect x="9" y="3.5" width="7" height="7" rx="1.5" transform="rotate(45 9 3.5)" />
          <rect x="19" y="13.5" width="7" height="7" rx="1.5" transform="rotate(45 19 13.5)" />
          <rect x="9" y="13.5" width="7" height="7" rx="1.5" transform="rotate(45 9 13.5)" />
          <rect x="19" y="3.5" width="7" height="7" rx="1.5" transform="rotate(45 19 3.5)" />
        </svg>
      )}
      {kind === 'card' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[46%] w-[46%]" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="6" width="22" height="16" rx="3" />
          <circle cx="14" cy="14" r="3" />
        </svg>
      )}
      {kind === 'shield' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[48%] w-[48%]" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3l8 3.5v6.5c0 5.4-3.4 9.9-8 11.8-4.6-1.9-8-6.4-8-11.8V6.5L14 3z" />
          <path d="M10.5 14l2.4 2.4 4.8-5" />
        </svg>
      )}
      {kind === 'phone' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[48%] w-[48%]" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="7" y="3" width="14" height="22" rx="3.2" />
          <line x1="12" y1="21" x2="16" y2="21" />
        </svg>
      )}
      {kind === 'store' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[46%] w-[46%]" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11l2-6h16l2 6" />
          <path d="M5 11v11h18V11" />
          <path d="M11 22v-6h6v6" />
        </svg>
      )}
      {kind === 'crypto' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[48%] w-[48%]" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3l9.5 5.5v11L14 25l-9.5-5.5v-11L14 3z" />
          <path d="M11.5 10h4a2 2 0 010 4h-4m0-4v8m0-4h4.5a2 2 0 010 4h-4.5" />
        </svg>
      )}
      {kind === 'plane' && (
        <svg viewBox="0 0 28 28" fill="none" className="h-[46%] w-[46%]" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 14l19-8-6 19-3.5-7.5L4 14z" />
        </svg>
      )}
    </span>
  );
}

/** Glossy 3D purple Pix diamond emblem (Parte 3 — Tab 01) */
function GlossyPixEmblem3D() {
  return (
    <svg
      viewBox="0 0 180 180"
      className="h-[108px] w-[108px] drop-shadow-[0_22px_30px_rgba(76,6,138,0.45)] sm:h-[130px] sm:w-[130px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pixExtrude" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4c0688" />
          <stop offset="100%" stopColor="#2e0357" />
        </linearGradient>
        <linearGradient id="pixFace" x1="12%" y1="6%" x2="88%" y2="94%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="32%" stopColor="#931cf2" />
          <stop offset="76%" stopColor="#7708c4" />
          <stop offset="100%" stopColor="#580694" />
        </linearGradient>
        <linearGradient id="pixSpec" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="45%" stopColor="#e9d5ff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(8, 10) rotate(-6 90 90)">
        <rect x="65" y="18" width="50" height="50" rx="14" transform="rotate(45 90 43)" fill="url(#pixExtrude)" />
        <rect x="65" y="112" width="50" height="50" rx="14" transform="rotate(45 90 137)" fill="url(#pixExtrude)" />
        <rect x="18" y="65" width="50" height="50" rx="14" transform="rotate(45 43 90)" fill="url(#pixExtrude)" />
        <rect x="112" y="65" width="50" height="50" rx="14" transform="rotate(45 137 90)" fill="url(#pixExtrude)" />
      </g>
      <g transform="rotate(-6 90 90)">
        <rect x="65" y="18" width="50" height="50" rx="14" transform="rotate(45 90 43)" fill="url(#pixFace)" stroke="url(#pixSpec)" strokeWidth="2.4" />
        <rect x="65" y="112" width="50" height="50" rx="14" transform="rotate(45 90 137)" fill="url(#pixFace)" stroke="url(#pixSpec)" strokeWidth="2.4" />
        <rect x="18" y="65" width="50" height="50" rx="14" transform="rotate(45 43 90)" fill="url(#pixFace)" stroke="url(#pixSpec)" strokeWidth="2.4" />
        <rect x="112" y="65" width="50" height="50" rx="14" transform="rotate(45 137 90)" fill="url(#pixFace)" stroke="url(#pixSpec)" strokeWidth="2.4" />
      </g>
    </svg>
  );
}

/** Glossy 3D purple chat bubble with 3 white dots (Parte 3 — Tab 04, frames 009–010) */
function GlossyChatBubble3D() {
  return (
    <svg
      viewBox="0 0 180 165"
      className="h-[108px] w-[118px] drop-shadow-[0_24px_30px_rgba(72,6,130,0.45)] sm:h-[126px] sm:w-[138px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chatExtrude" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4c0688" />
          <stop offset="100%" stopColor="#2a024d" />
        </linearGradient>
        <linearGradient id="chatFace" x1="10%" y1="6%" x2="88%" y2="95%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="28%" stopColor="#931cf2" />
          <stop offset="76%" stopColor="#7708c4" />
          <stop offset="100%" stopColor="#580694" />
        </linearGradient>
      </defs>
      {/* Back 3D depth */}
      <path
        d="M34 26 H148 C162 26 172 36 172 50 V106 C172 120 162 130 148 130 H70 L38 156 C32 160 25 156 25 149 V130 H34 C20 130 10 120 10 106 V50 C10 36 20 26 34 26 Z"
        fill="url(#chatExtrude)"
        transform="rotate(-5 90 85)"
      />
      {/* Front glossy face */}
      <path
        d="M28 20 H142 C156 20 166 30 166 44 V100 C166 114 156 124 142 124 H64 L32 150 C26 154 19 150 19 143 V124 H28 C14 124 4 114 4 100 V44 C4 30 14 20 28 20 Z"
        fill="url(#chatFace)"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2.4"
        transform="rotate(-5 90 85)"
      />
      {/* Crisp white dots */}
      <g transform="rotate(-5 90 85)">
        <circle cx="56" cy="72" r="9.5" fill="#ffffff" />
        <circle cx="88" cy="72" r="9.5" fill="#ffffff" />
        <circle cx="120" cy="72" r="9.5" fill="#ffffff" />
      </g>
    </svg>
  );
}

/** Fanned 3-card real photo collage for Caixinhas (Parte 3 — Tab 02, frames 006–007) */
function CaixinhasPhotoFan() {
  return (
    <div className="relative h-[134px] w-[148px]" aria-hidden="true">
      {/* Back-right cozy home photo */}
      <div className="absolute right-0 top-1 h-[84px] w-[84px] rotate-[10deg] overflow-hidden rounded-[16px] border-[3.5px] border-white bg-amber-100 shadow-[0_14px_28px_rgba(48,12,86,0.22)]">
        <img
          src="/assets/app/caixinha-casa.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      {/* Left green plants / reserve photo */}
      <div className="absolute left-0 top-4 h-[88px] w-[88px] -rotate-[12deg] overflow-hidden rounded-[16px] border-[3.5px] border-white bg-emerald-100 shadow-[0_16px_30px_rgba(48,12,86,0.24)]">
        <img
          src="/assets/app/caixinha-reserva.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      {/* Front hero beach sunset travel photo */}
      <div className="absolute bottom-0 left-[26px] h-[94px] w-[96px] -rotate-[3deg] overflow-hidden rounded-[18px] border-[4px] border-white bg-sky-200 shadow-[0_20px_38px_rgba(48,12,86,0.3)]">
        <img
          src="/assets/app/caixinha-viagem.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

/* ============================================================================
   AUTHENTIC NUBANK iOS APP SCREENS (real icons, real status bar, real photos)
   ============================================================================ */

function PhoneStatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? 'text-white' : 'text-zinc-900';
  return (
    <div className={`mb-3 flex items-center justify-between text-[10px] font-bold ${color}`}>
      <span>9:41</span>
      <span className="h-[15px] w-[68px] rounded-full bg-[#0d0a12]" />
      <span className="flex items-center gap-1">
        <svg viewBox="0 0 16 12" fill="currentColor" className="h-2.5 w-3">
          <rect x="0" y="8" width="2.5" height="4" rx="0.6" />
          <rect x="4" y="5.5" width="2.5" height="6.5" rx="0.6" />
          <rect x="8" y="3" width="2.5" height="9" rx="0.6" />
          <rect x="12" y="0.5" width="2.5" height="11.5" rx="0.6" />
        </svg>
        <svg viewBox="0 0 22 12" fill="none" className="h-2.5 w-4">
          <rect x="0.8" y="1" width="17" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="2.8" y="3" width="12.5" height="6" rx="1" fill="currentColor" />
          <rect x="19" y="4" width="2" height="4" rx="0.8" fill="currentColor" />
        </svg>
      </span>
    </div>
  );
}

function ScreenConta() {
  const actions = [
    {
      label: 'Área Pix',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
          <rect x="6.5" y="2.5" width="5" height="5" rx="1" transform="rotate(45 6.5 2.5)" />
          <rect x="13.5" y="9.5" width="5" height="5" rx="1" transform="rotate(45 13.5 9.5)" />
          <rect x="6.5" y="9.5" width="5" height="5" rx="1" transform="rotate(45 6.5 9.5)" />
          <rect x="13.5" y="2.5" width="5" height="5" rx="1" transform="rotate(45 13.5 2.5)" />
        </svg>
      ),
    },
    {
      label: 'Pagar',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="h-4 w-4">
          <path d="M3 5v10M6 5v10M9.5 5v10M13 5v10M17 5v10" />
        </svg>
      ),
    },
    {
      label: 'Transferir',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M6 14L14 6M8 6h6v6" />
        </svg>
      ),
    },
    {
      label: 'Depositar',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M14 6L6 14M12 14H6V8" />
        </svg>
      ),
    },
  ];

  return (
    <div className="h-full bg-white text-[#171022]">
      <div className="bg-[#820ad1] px-4 pb-4 pt-3 text-white">
        <PhoneStatusBar dark />
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
                <circle cx="10" cy="7" r="3" />
                <path d="M4.5 16.5c1-2.8 3-4.2 5.5-4.2s4.5 1.4 5.5 4.2" strokeLinecap="round" />
              </svg>
            </span>
          </div>
          <div className="flex items-center gap-3 opacity-95">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z" />
              <circle cx="10" cy="10" r="2" />
            </svg>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M8.5 8a1.7 1.7 0 013.2.8c0 1.2-1.7 1.5-1.7 2.7M10 14.3h.01" strokeLinecap="round" />
            </svg>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              <rect x="3" y="5" width="14" height="10" rx="2" />
              <path d="M3.5 6l6.5 4.5L16.5 6" />
            </svg>
          </div>
        </div>
        <p className="mt-3 text-[12px] font-bold">Olá, João</p>
      </div>

      <div className="px-4 py-3.5">
        <div className="flex items-center justify-between text-[11.5px] font-bold text-[#120a1c]">
          <span>Conta</span>
          <span className="text-zinc-400">›</span>
        </div>
        <p className="mt-0.5 font-display text-[17.5px] font-extrabold tracking-tight text-[#120a1c]">
          R$ 1.356,98
        </p>

        <div className="mt-4 grid grid-cols-4 gap-1.5 text-center">
          {actions.map((act) => (
            <div key={act.label} className="flex flex-col items-center gap-1.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0eff4] text-[#171022]">
                {act.icon}
              </span>
              <span className="text-[8.5px] font-semibold leading-tight text-[#1c102b]">
                {act.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#f0eff4] px-3 py-2.5 text-[10.5px] font-bold text-[#171022]">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4 text-[#171022]">
            <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
            <line x1="2.5" y1="8.5" x2="17.5" y2="8.5" />
          </svg>
          <span>Meus cartões</span>
        </div>

        <div className="mt-4 border-t border-black/[0.06] pt-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-[#120a1c]">Cartão de crédito</p>
            <span className="text-zinc-400">›</span>
          </div>
          <p className="mt-1 text-[9.5px] font-medium text-zinc-500">Fatura atual</p>
          <p className="font-display text-[15.5px] font-extrabold text-[#120a1c]">R$ 324,15</p>
          <p className="mt-0.5 text-[9px] text-zinc-500">Limite disponível de R$ 4.675,85</p>
        </div>
      </div>
    </div>
  );
}

function ScreenPix({ isCenter, showReceipt }: { isCenter?: boolean; showReceipt?: boolean }) {
  const pixActions = [
    {
      label: 'Transferir',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M10 15V5M6 9l4-4 4 4" />
        </svg>
      ),
    },
    {
      label: 'Programar',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <rect x="3" y="4.5" width="14" height="12.5" rx="2.2" />
          <path d="M6.5 2.5v3M13.5 2.5v3M3 8.5h14" />
        </svg>
      ),
    },
    {
      label: 'Ler QR code',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <rect x="3" y="3" width="5" height="5" rx="1" />
          <rect x="12" y="3" width="5" height="5" rx="1" />
          <rect x="3" y="12" width="5" height="5" rx="1" />
          <path d="M12 12h2v2h-2zM15.5 15.5h1.5v1.5h-1.5zM15.5 12H17M12 15.5V17" />
        </svg>
      ),
    },
    {
      label: 'Pix Copia e Cola',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <rect x="7" y="7" width="9.5" height="10" rx="2" />
          <path d="M13 7V4.5A1.5 1.5 0 0011.5 3h-6A1.5 1.5 0 004 4.5v7A1.5 1.5 0 005.5 13H7" />
        </svg>
      ),
    },
    {
      label: 'Cobrar',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <circle cx="10" cy="10" r="7" />
          <path d="M11.6 7.8c-.4-.6-1-.8-1.7-.8-1 0-1.7.5-1.7 1.3 0 1.8 3.6 1 3.6 2.9 0 .9-.8 1.5-1.9 1.5-.8 0-1.5-.3-1.9-.9M10 6v8" />
        </svg>
      ),
    },
    {
      label: 'Depositar',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M10 5v10M6 11l4 4 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <div className={`relative h-full ${isCenter ? 'bg-white px-5' : 'bg-[#f4eefb] px-4'} pb-5 pt-3 text-[#140b20]`}>
      <PhoneStatusBar />

      <span className="text-[16px] leading-none text-zinc-500">×</span>
      <h3 className={`mt-1.5 font-display font-extrabold tracking-tight text-[#120a1c] ${isCenter ? 'text-[21px]' : 'text-[15px]'}`}>
        Área Pix
      </h3>
      <p className="mt-1 text-[10.5px] leading-[1.42] text-zinc-500">
        Envie e receba pagamentos a qualquer hora e dia da semana, sem pagar nada por isso.
      </p>

      <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#f1eff5] px-3.5 py-2.5">
        <span className="text-[11.5px] font-semibold text-[#180d26]">R$ 120,00 para Ana</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#820ad1]/12 text-[#820ad1]">
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
            <path d="M3 10l14-6-4 14-3-5-7-3z" />
          </svg>
        </span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-x-2.5 gap-y-4 text-center">
        {pixActions.map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-1.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f0eff4] text-[#171022]">
              {item.icon}
            </span>
            <span className="text-[9px] font-semibold leading-tight text-zinc-700">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Pix sent confirmation sheet inside center phone (exact Parte_3.mp4 frames 001–005!) */}
      {isCenter && (
        <div
          className={`absolute inset-x-0 bottom-0 rounded-t-[26px] border-t border-black/[0.05] bg-white px-5 pb-6 pt-5 text-center shadow-[0_-14px_34px_rgba(32,10,64,0.12)] transition-all duration-500 ${
            showReceipt ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#820ad1] text-white shadow-[0_8px_20px_rgba(130,10,209,0.38)]">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M4.5 10.5l3.5 3.5 7.5-7.5" />
            </svg>
          </span>
          <p className="mt-2.5 text-[11px] font-semibold text-zinc-500">Pix enviado</p>
          <p className="font-display text-[21px] font-extrabold tracking-tight text-[#120a1c]">
            R$ 120,00
          </p>
          <p className="mt-0.5 text-[10px] text-zinc-400">para Ana Souza, agora mesmo</p>
        </div>
      )}
    </div>
  );
}

function ScreenCaixinhas({ isCenter, barFill = 1 }: { isCenter?: boolean; barFill?: number }) {
  const boxes = [
    { title: 'Viagem', value: 'R$ 4.680,00', pct: 78, img: '/assets/app/caixinha-viagem.jpg' },
    { title: 'Reserva', value: 'R$ 3.150,00', pct: 56, img: '/assets/app/caixinha-reserva.jpg' },
    { title: 'Casa nova', value: 'R$ 4.510,00', pct: 68, img: '/assets/app/caixinha-casa.jpg' },
  ];

  return (
    <div className={`flex h-full flex-col justify-between ${isCenter ? 'bg-white px-5' : 'bg-[#f4eefb] px-4'} pb-5 pt-3 text-[#140b20]`}>
      <div>
        <PhoneStatusBar />

        <h3 className={`font-display font-extrabold tracking-tight text-[#120a1c] ${isCenter ? 'text-[20px]' : 'text-[14.5px]'}`}>
          Caixinhas
        </h3>

        <div className="mt-3.5 rounded-2xl bg-[#f0eff4] p-3.5">
          <span className="text-[10px] font-medium text-zinc-500">Total guardado</span>
          <p className={`mt-0.5 font-display font-extrabold text-[#120a1c] ${isCenter ? 'text-[20px]' : 'text-[15.5px]'}`}>
            R$ 12.340,00
          </p>
        </div>

        <div className="mt-4 space-y-3.5">
          {boxes.map((b) => (
            <div key={b.title} className="flex items-center gap-3">
              <img
                src={b.img}
                alt={b.title}
                className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] font-bold text-[#120a1c]">{b.title}</p>
                <p className="text-[10px] font-medium text-zinc-500">{b.value}</p>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-purple-100">
                  <div
                    className="h-full rounded-full bg-[#820ad1] transition-all duration-300"
                    style={{ width: `${Math.round(b.pct * barFill)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-full bg-[#820ad1] py-2.5 text-center text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(130,10,209,0.35)]">
        Criar Caixinha
      </div>
    </div>
  );
}

function ScreenCartao({ isCenter, updated }: { isCenter?: boolean; updated?: boolean }) {
  const txList = [
    ...(updated
      ? [
          {
            title: 'Padaria Central',
            when: 'Agora',
            price: 'R$ 18,90',
            icon: (
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
                <path d="M5 7h10l-1 9.5H6L5 7zM7.5 7V5.5a2.5 2.5 0 015 0V7" />
              </svg>
            ),
          },
        ]
      : []),
    {
      title: 'Passagem aérea',
      when: 'Ontem',
      price: 'R$ 189,00',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
          <path d="M17 3L8.5 11.5M17 3l-5.5 14-3-5.5L3 8.5 17 3z" />
        </svg>
      ),
    },
    {
      title: 'NuCel',
      when: 'Segunda-feira',
      price: 'R$ 45,00',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5">
          <rect x="5.5" y="2.5" width="9" height="15" rx="2" />
          <line x1="8.5" y1="14.5" x2="11.5" y2="14.5" />
        </svg>
      ),
    },
    {
      title: 'Mercado',
      when: 'Domingo',
      price: 'R$ 90,15',
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
          <path d="M3 4h2l1.8 8.5h8.2L17 6.5H6" />
          <circle cx="8" cy="15.5" r="1" fill="currentColor" />
          <circle cx="14" cy="15.5" r="1" fill="currentColor" />
        </svg>
      ),
    },
  ].slice(0, 3);

  return (
    <div className={`h-full ${isCenter ? 'bg-white px-5' : 'bg-[#f4eefb] px-4'} pb-5 pt-3 text-[#140b20]`}>
      <PhoneStatusBar />

      <h3 className={`font-display font-extrabold tracking-tight text-[#120a1c] ${isCenter ? 'text-[19px]' : 'text-[13.5px]'}`}>
        Cartão de crédito
      </h3>
      <p className="mt-3 text-[10px] font-medium text-zinc-500">Fatura atual</p>
      <p className={`font-display font-extrabold tracking-tight text-[#120a1c] ${isCenter ? 'text-[23px]' : 'text-[17px]'}`}>
        {updated ? 'R$ 343,05' : 'R$ 324,15'}
      </p>

      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-purple-100">
        <div className="h-full w-[14%] rounded-full bg-[#820ad1]" />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[9.5px] text-zinc-500">
        <span>Limite disponível</span>
        <span className="font-semibold text-zinc-700">R$ 4.656,95</span>
      </div>

      <div className="mt-6 space-y-3.5">
        {txList.map((tx) => (
          <div key={tx.title} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f0eff4] text-[#1c102b]">
                {tx.icon}
              </span>
              <div>
                <p className="text-[11px] font-bold text-[#120a1c]">{tx.title}</p>
                <p className="text-[9px] text-zinc-400">{tx.when}</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#120a1c]">{tx.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenAjuda({ isCenter, chatProgress = 0 }: { isCenter?: boolean; chatProgress?: number }) {
  const showTyping1 = isCenter && chatProgress >= 0.05 && chatProgress < 0.16;
  const showMsg2 = !isCenter || chatProgress >= 0.16;
  const showMsg3 = isCenter && chatProgress >= 0.34;
  const showTyping2 = isCenter && chatProgress >= 0.42 && chatProgress < 0.52;
  const showMsg4 = isCenter && chatProgress >= 0.52;
  const showVirtualCard = isCenter && chatProgress >= 0.66;
  const showMsg5 = isCenter && chatProgress >= 0.78;
  const showMsg6 = isCenter && chatProgress >= 0.88;

  return (
    <div
      className={`flex h-full flex-col justify-between ${
        isCenter ? 'bg-white px-4' : 'bg-[#f4eefb] px-4'
      } pb-3.5 pt-3 text-[#150724]`}
    >
      <div className="min-h-0 flex-1 overflow-hidden">
        <PhoneStatusBar />

        <div className="flex items-center justify-between border-b border-black/[0.06] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#9824f5] to-[#7310c4] shadow-sm">
              <span className="nu-logo-mask h-3 w-5 bg-white" />
            </span>
            <div className="leading-tight">
              <span className="block text-[12px] font-bold text-[#150724]">Ajuda Nubank</span>
              <span className="text-[8.5px] font-medium text-zinc-400">Atendimento humano 24h</span>
            </div>
          </div>
          <span className="text-[9.5px] font-bold text-emerald-600 drop-shadow-[0_2px_8px_rgba(16,185,129,0.28)]">
            Online
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-2 text-[10.5px] leading-[1.38]">
          {/* Turn 1 — User */}
          <div className="ml-auto max-w-[84%] rounded-2xl rounded-tr-sm bg-[#8b18e6] px-3 py-2 font-medium text-white shadow-sm">
            Oi! Meu cartão já foi enviado?
          </div>

          {/* Typing indicator 1 */}
          {showTyping1 && (
            <div className="inline-flex w-fit items-center gap-1 rounded-2xl rounded-tl-sm bg-[#f3ebfb] px-3 py-2">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8b18e6]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8b18e6] [animation-delay:0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8b18e6] [animation-delay:0.3s]" />
            </div>
          )}

          {/* Turn 2 — Nubank */}
          {showMsg2 && (
            <div className="max-w-[86%] rounded-2xl rounded-tl-sm bg-[#f3ebfb] px-3 py-2 font-medium text-[#170c26] transition-all duration-300">
              Oi, João! Já foi, sim. Está em transporte e chega em até 2 dias úteis.
            </div>
          )}

          {/* Turn 3 — User */}
          {showMsg3 && (
            <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#8b18e6] px-3 py-2 font-medium text-white shadow-sm transition-all duration-300">
              Consigo usar antes de chegar?
            </div>
          )}

          {/* Typing indicator 2 */}
          {showTyping2 && (
            <div className="inline-flex w-fit items-center gap-1 rounded-2xl rounded-tl-sm bg-[#f3ebfb] px-3 py-2">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8b18e6]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8b18e6] [animation-delay:0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8b18e6] [animation-delay:0.3s]" />
            </div>
          )}

          {/* Turn 4 — Nubank */}
          {showMsg4 && (
            <div className="max-w-[86%] rounded-2xl rounded-tl-sm bg-[#f3ebfb] px-3 py-2 font-medium text-[#170c26] transition-all duration-300">
              Sim! Seu cartão virtual já está pronto para compras online e por aproximação.
            </div>
          )}

          {/* Action Card inside Chat */}
          {showVirtualCard && (
            <div className="flex max-w-[88%] items-center justify-between gap-2 rounded-2xl border border-[#8b18e6]/15 bg-[#faf4fe] px-3 py-2 shadow-sm transition-all duration-300">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/card/card-front.jpg"
                  alt=""
                  className="h-7 w-11 rounded object-cover shadow-sm"
                />
                <div className="leading-tight">
                  <p className="text-[10px] font-extrabold text-[#150724]">Cartão virtual</p>
                  <p className="text-[8.5px] font-semibold text-emerald-600">•••• 4829 · Ativo</p>
                </div>
              </div>
              <span className="rounded-full bg-[#8b18e6] px-2.5 py-1 text-[8.5px] font-bold text-white">
                Abrir
              </span>
            </div>
          )}

          {/* Turn 5 — User */}
          {showMsg5 && (
            <div className="ml-auto max-w-[76%] rounded-2xl rounded-tr-sm bg-[#8b18e6] px-3 py-2 font-medium text-white shadow-sm transition-all duration-300">
              Perfeito, muito obrigado!
            </div>
          )}

          {/* Turn 6 — Nubank */}
          {showMsg6 && (
            <div className="max-w-[86%] rounded-2xl rounded-tl-sm bg-[#f3ebfb] px-3 py-2 font-medium text-[#170c26] transition-all duration-300">
              Conte com a gente sempre, 24h por dia.
            </div>
          )}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between rounded-full bg-[#f0eff4] px-3.5 py-2 text-[10px] text-zinc-500">
        <span>
          {showTyping1 || showTyping2
            ? 'Atendente digitando...'
            : showMsg6
              ? 'Atendimento concluído ✓'
              : 'Escreva sua mensagem'}
        </span>
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5 text-[#8b18e6]">
          <path d="M3 10l14-6-4 14-3-5-7-3z" />
        </svg>
      </div>
    </div>
  );
}

export function EcosystemSection({
  sceneStateRef,
  headerRef,
  lenisRef,
  onHeaderThemeChange,
}: EcosystemSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const marqueeBandRef = useRef<HTMLElement>(null);
  const appSectionRef = useRef<HTMLElement>(null);
  const appPinTrackRef = useRef<HTMLDivElement>(null);
  const appStageRef = useRef<HTMLDivElement>(null);

  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);

  // Direct DOM refs for live purple pill fill bars (zero React thrash on scrub)
  const pillFillRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [subProgress, setSubProgress] = useState(0.5);

  const currentTab = APP_TABS[activeIdx] ?? APP_TABS[0];

  const scrollToTab = useCallback(
    (tabIdx: number) => {
      const track = appPinTrackRef.current;
      if (!track) {
        setActiveIdx(tabIdx);
        return;
      }
      // Subtract 2*innerHeight: 1 viewport for sticky stage + 1 viewport for Ultravioleta curtain rise
      const tabsScrollSpan = Math.max(0, track.offsetHeight - window.innerHeight * 2);
      const targetProgress = (tabIdx + 0.35) / 4;
      const dest = track.offsetTop + tabsScrollSpan * targetProgress;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(dest, { duration: 1.0 });
      } else {
        window.scrollTo({ top: dest, behavior: 'smooth' });
      }
    },
    [lenisRef],
  );

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const marqueeBand = marqueeBandRef.current;
    const appPinTrack = appPinTrackRef.current;
    const appStage = appStageRef.current;
    if (!wrapper || !marqueeBand || !appPinTrack || !appStage) return;

    const reducedMotion = prefersReducedMotion();
    const state = sceneStateRef.current;

    const ctx = gsap.context(() => {
      // Adaptive Header: dark -> light on white sheet entry
      ScrollTrigger.create({
        trigger: marqueeBand,
        start: 'top 14%',
        onEnter: () => onHeaderThemeChange('light'),
        onLeaveBack: () => onHeaderThemeChange('dark'),
      });

      // Bring header smoothly back in as white sheet enters (Parte 2 frame 002)
      ScrollTrigger.create({
        trigger: marqueeBand,
        start: 'top 86%',
        onEnter: () => {
          if (headerRef.current) {
            gsap.to(headerRef.current, {
              y: 0,
              autoAlpha: 1,
              duration: 0.45,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          }
        },
        onLeaveBack: () => {
          if (headerRef.current) {
            gsap.to(headerRef.current, {
              y: -34,
              autoAlpha: 0,
              duration: 0.35,
              ease: 'power2.in',
              overwrite: 'auto',
            });
          }
        },
      });

      if (reducedMotion) {
        state.cardOpacity = 0;
        return;
      }

      // 1. 3-ROW KINETIC MARQUEE SCRUB
      gsap
        .timeline({
          scrollTrigger: {
            trigger: marqueeBand,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        })
        .fromTo(row1Ref.current, { xPercent: -6 }, { xPercent: -26, ease: 'none' }, 0)
        .fromTo(row2Ref.current, { xPercent: -26 }, { xPercent: -4, ease: 'none' }, 0)
        .fromTo(row3Ref.current, { xPercent: -8 }, { xPercent: -28, ease: 'none' }, 0);

      // 2. SINGLE CONTINUOUS 3D CARD TIMELINE: MARQUEE -> GLIDES INTO CENTER PHONE SCREEN & DISSOLVES INSIDE!
      gsap
        .timeline({
          defaults: { ease: 'none', immediateRender: false },
          scrollTrigger: {
            trigger: marqueeBand,
            start: 'top 95%',
            endTrigger: appPinTrack,
            end: 'top 6%',
            scrub: 0.72,
          },
        })
        // Phase A (0..44): Compact card glides cleanly along the right side of the Marquee
        .to(
          state,
          {
            centerGlide: 0,
            cardOffsetX: 0.36,
            cardOffsetY: 0.04,
            cardScale: 0.68,
            echoStrength: 0.22,
            rotationY: Math.PI * 5 - 0.16,
            rotationX: 0.05,
            rotationZ: -0.07,
            specularFlare: 0.04,
            specularSweep: 0.15,
            cardOpacity: 1,
            duration: 44,
            ease: 'power1.inOut',
          },
          0,
        )
        // Phase B (44..78): Travels smoothly in an arc from right -> exact center, aligns straight & aims into the center phone screen
        .to(
          state,
          {
            centerGlide: 1,
            cardOffsetX: 0,
            cardOffsetY: -0.04,
            cardScale: 0.44,
            echoStrength: 0.06,
            rotationY: Math.PI * 6,
            rotationX: 0,
            rotationZ: 0,
            specularFlare: 0.18,
            specularSweep: 0.05,
            cardOpacity: 1,
            duration: 34,
            ease: 'power2.inOut',
          },
          44,
        )
        // Phase C (78..100): Enters straight INTO the center iPhone screen & dissolves cleanly inside it!
        .to(
          state,
          {
            centerGlide: 1,
            cardOffsetX: 0,
            cardOffsetY: -0.14,
            cardScale: 0.24,
            echoStrength: 0,
            cardOpacity: 0,
            specularFlare: 0,
            duration: 22,
            ease: 'power2.in',
          },
          78,
        );

      // 3. MASKED LINE-CLIP REVEALS
      gsap.utils.toArray<HTMLElement>('.p2-clip-group').forEach((group) => {
        const lines = group.querySelectorAll('.p2-clip-line');
        gsap.fromTo(
          lines,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });

      // 4. HARD GUARD: Once inside the 4-tab phone stage (after card enters phone), keep Hero 3D card 100% hidden
      ScrollTrigger.create({
        trigger: appPinTrack,
        start: 'top 4%',
        end: 'max',
        onEnter: () => {
          state.cardOpacity = 0;
          state.echoStrength = 0;
        },
        onUpdate: () => {
          state.cardOpacity = 0;
          state.echoStrength = 0;
        },
      });

      // 5. STICKY 4-TAB SCROLL CAROUSEL (stays frozen in place while dark Ultravioleta rises up over it!)
      let lastBucket = 0;

      ScrollTrigger.create({
        trigger: appPinTrack,
        start: 'top top',
        end: () => `+=${Math.max(1, appPinTrack.offsetHeight - window.innerHeight * 2)}`,
        invalidateOnRefresh: true,
        scrub: 0.6,
        onEnter: () => {
          if (headerRef.current) {
            gsap.to(headerRef.current, { y: -34, autoAlpha: 0, duration: 0.35, overwrite: 'auto' });
          }
        },
        onLeave: () => {
          if (headerRef.current) {
            gsap.to(headerRef.current, { y: 0, autoAlpha: 1, duration: 0.45, overwrite: 'auto' });
          }
        },
        onEnterBack: () => {
          onHeaderThemeChange('light');
          if (headerRef.current) {
            gsap.to(headerRef.current, { y: -34, autoAlpha: 0, duration: 0.35, overwrite: 'auto' });
          }
        },
        onLeaveBack: () => {
          if (headerRef.current) {
            gsap.to(headerRef.current, { y: 0, autoAlpha: 1, duration: 0.45, overwrite: 'auto' });
          }
        },
        onUpdate: (self) => {
          const p = self.progress;
          const scaled = p * 4;
          const idx = Math.min(3, Math.floor(scaled));
          const localP = Math.min(1, Math.max(0, scaled - idx));

          // Direct DOM progress fill inside each active tab pill
          pillFillRefs.current.forEach((bar, i) => {
            if (!bar) return;
            const fill = i === idx ? Math.max(0.08, localP) : 0;
            bar.style.transform = `scaleX(${fill.toFixed(3)})`;
          });

          if (idx !== lastBucket) {
            lastBucket = idx;
            setActiveIdx(idx);
          }

          // Quantize subProgress smoothly (20 steps) so multi-turn chat messages flow naturally with scroll
          const quantized = Math.round(localP * 20) / 20;
          setSubProgress((prev) => (prev === quantized ? prev : quantized));
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, [sceneStateRef, headerRef, onHeaderThemeChange]);

  return (
    <div
      ref={wrapperRef}
      className="relative z-10 -mt-10 w-full rounded-t-[36px] bg-[#d8a6fc] shadow-[0_-24px_80px_rgba(4,1,14,0.55)] sm:rounded-t-[52px]"
      style={{
        backgroundImage:
          'linear-gradient(90deg, #e2bafe 0%, #d8a6fc 50%, #cc91fa 100%)',
      }}
    >
      {/* =====================================================================
          SECTION 2A — PEARL-TO-LILAC GLASS ECOSYSTEM MARQUEE SHEET (bg-ecosystem)
          Transparent section over the shared parent lavender canvas so zero seam can occur!
         ===================================================================== */}
      <section
        id="conta"
        ref={marqueeBandRef}
        aria-label="Ecossistema Nubank"
        className="relative overflow-hidden rounded-t-[36px] bg-transparent pb-24 pt-16 text-[#150724] sm:rounded-t-[52px] sm:pb-32 sm:pt-24"
      >
        {/* Pearl-White to Silky Lilac Glassmorphism Background — fades cleanly to 0% alpha before bottom edge */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
          style={{
            maskImage:
              'linear-gradient(180deg, black 0%, black 46%, rgba(0,0,0,0.45) 74%, transparent 98%)',
            WebkitMaskImage:
              'linear-gradient(180deg, black 0%, black 46%, rgba(0,0,0,0.45) 74%, transparent 98%)',
          }}
        >
          <img
            src="/assets/backgrounds/bg-ecosystem.jpg"
            alt=""
            className="h-full w-full object-cover object-[78%_bottom] opacity-95"
          />
          {/* Airy Pearl-White Scrim on Upper-Left so Marquee & Headline Stay Razor-Crisp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(125deg, rgba(251,245,255,0.92) 0%, rgba(250,242,255,0.68) 42%, rgba(235,204,254,0.18) 74%, rgba(215,164,250,0.08) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col gap-5 sm:gap-7" aria-hidden="true">
          <div ref={row1Ref} className="flex w-max items-center gap-6 will-change-transform sm:gap-9">
            {ROW_1.map((item, idx) => (
              <div key={`r1-${idx}`} className="flex items-center gap-6 sm:gap-9">
                <span
                  className={`font-display text-[clamp(3.6rem,8.4vw,7.4rem)] leading-[0.98] font-extrabold tracking-[-0.04em] whitespace-nowrap ${
                    item.solid ? 'text-[#7b0fd6]' : 'marquee-outline'
                  }`}
                >
                  {item.text}
                </span>
                <MarqueeTileIcon kind={item.icon} />
              </div>
            ))}
          </div>

          <div ref={row2Ref} className="flex w-max items-center gap-6 will-change-transform sm:gap-9">
            {ROW_2.map((item, idx) => (
              <div key={`r2-${idx}`} className="flex items-center gap-6 sm:gap-9">
                <MarqueeTileIcon kind={item.icon} />
                <span
                  className={`font-display text-[clamp(3.6rem,8.4vw,7.4rem)] leading-[0.98] font-extrabold tracking-[-0.04em] whitespace-nowrap ${
                    item.solid ? 'text-[#7b0fd6]' : 'marquee-outline'
                  }`}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          <div ref={row3Ref} className="flex w-max items-center gap-6 will-change-transform sm:gap-9">
            {ROW_3.map((item, idx) => (
              <div key={`r3-${idx}`} className="flex items-center gap-6 sm:gap-9">
                <span
                  className={`font-display text-[clamp(3.6rem,8.4vw,7.4rem)] leading-[0.98] font-extrabold tracking-[-0.04em] whitespace-nowrap ${
                    item.solid ? 'text-[#7b0fd6]' : 'marquee-outline'
                  }`}
                >
                  {item.text}
                </span>
                <MarqueeTileIcon kind={item.icon} />
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-16 max-w-[1180px] px-6 sm:mt-24 sm:px-10">
          <div className="p2-clip-group max-w-[680px]">
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.1rem)] leading-[1.06] font-extrabold tracking-[-0.036em] text-[#150724]">
              <span className="clip-mask">
                <span className="p2-clip-line block">Do Pix ao investimento,</span>
              </span>
              <span className="clip-mask">
                <span className="p2-clip-line block text-[#7b0fd6]">tudo em um só app.</span>
              </span>
            </h2>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2B + 3A — SEAMLESSLY CONNECTED IRIDESCENT LAVENDER APP WORLD (bg-app)
          Transparent over the exact same parent canvas -> mathematically 0px seam!
         ===================================================================== */}
      <section
        id="app"
        ref={appSectionRef}
        aria-label="Conta do Nubank — App interativo"
        className="relative bg-transparent text-[#150724]"
      >
        {/* Top Centered Header sitting directly on the shared continuous lavender canvas */}
        <div className="relative pb-6 pt-16 sm:pb-8 sm:pt-24">
          {/* Soft ambient pearl-orchid halo behind headline (zero edge boundaries) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-[320px] -translate-y-1/2"
            style={{
              background:
                'radial-gradient(ellipse 58% 60% at 50% 50%, rgba(250,240,255,0.34) 0%, rgba(235,196,255,0.12) 48%, rgba(216,166,252,0) 78%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-10">
            <div className="p2-clip-group mx-auto max-w-[780px] text-center">
              <p className="mb-3 text-[13px] font-semibold tracking-[0.01em] text-[#680cb8]">
                Conta digital gratuita
              </p>
              <h2 className="font-display text-[clamp(2.35rem,5.1vw,4.55rem)] leading-[1.03] font-extrabold tracking-[-0.038em] text-[#150724]">
                <span className="clip-mask">
                  <span className="p2-clip-line block">Tudo o que você precisa</span>
                </span>
                <span className="clip-mask">
                  <span className="p2-clip-line block text-[#7b0fd6]">sem pagar tarifas.</span>
                </span>
              </h2>
            </div>
          </div>
        </div>

        {/* Sticky 4-Tab Interactive App Carousel Track (+100vh bottom hold so dark Ultravioleta rises over frozen screen!) */}
        <div ref={appPinTrackRef} className="relative h-[420vh] w-full sm:h-[460vh]">
          <div
            ref={appStageRef}
            className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-6 sm:px-10"
          >
            {/* New Iridescent Orchid-Lavender Glassmorphism Stage Background — true alpha feather at top so zero seam can appear! */}
            <div
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              aria-hidden="true"
              style={{
                maskImage:
                  'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.42) 10%, rgba(0,0,0,0.88) 22%, black 34%, black 100%)',
                WebkitMaskImage:
                  'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.42) 10%, rgba(0,0,0,0.88) 22%, black 34%, black 100%)',
              }}
            >
              <img
                src="/assets/backgrounds/bg-app.jpg"
                alt=""
                className="h-full w-full object-cover object-center opacity-95"
              />
            </div>

            {/* 3-Phone Carousel + Harmonized Frosted Orchid Orbit Ring + Floating 3D Elements */}
            <div className="relative z-10 mx-auto flex w-full max-w-[960px] items-center justify-center">
              {/* Refined Luminous Orchid-Glass Elliptical Accent Ring (harmonizes with bg-app glass ring) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 500"
                fill="none"
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[108%] max-w-[980px] -translate-x-1/2 -translate-y-1/2 opacity-75"
              >
                <defs>
                  <linearGradient id="appOrbitGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                    <stop offset="48%" stopColor="#8b18e6" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#f5ddff" stopOpacity="0.88" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="500"
                  cy="255"
                  rx="435"
                  ry="188"
                  transform="rotate(-7 500 255)"
                  stroke="url(#appOrbitGlass)"
                  strokeWidth="6"
                />
              </svg>

              {/* Shifting 3-Phone Slots (collapses cleanly to 1 single centered phone on Tab 04 Atendimento!) */}
              <div
                className={`relative z-10 flex w-full items-center justify-center transition-all duration-500 ${
                  activeIdx === 3 ? 'gap-0' : 'gap-4 sm:gap-7 lg:gap-9'
                }`}
              >
                {/* LEFT SLOT (gracefully exits on Tab 04 Atendimento so only 1 focused screen stays!) */}
                <div
                  className={`hidden shrink-0 rounded-[34px] border-[3px] border-white bg-[#17121f] p-[6px] shadow-[0_28px_60px_rgba(68,14,122,0.28)] transition-all duration-500 md:block ${
                    activeIdx === 3
                      ? 'pointer-events-none w-0 scale-90 overflow-hidden border-0 p-0 opacity-0'
                      : 'w-[206px] opacity-100 lg:w-[234px]'
                  }`}
                >
                  <div className="h-[410px] overflow-hidden rounded-[28px] lg:h-[452px]">
                    {activeIdx === 0 && <ScreenConta />}
                    {activeIdx === 1 && <ScreenPix />}
                    {activeIdx === 2 && <ScreenCaixinhas barFill={0.85} />}
                  </div>
                </div>

                {/* CENTER HERO SLOT */}
                <div className="relative z-20 w-[266px] shrink-0 rounded-[40px] border-[4px] border-white bg-[#17121f] p-[7px] shadow-[0_36px_80px_rgba(62,10,112,0.34)] transition-all duration-500 sm:w-[292px] lg:w-[306px]">
                  <div className="h-[490px] overflow-hidden rounded-[33px] sm:h-[526px]">
                    {activeIdx === 0 && <ScreenPix isCenter showReceipt={subProgress >= 0.08} />}
                    {activeIdx === 1 && (
                      <ScreenCaixinhas isCenter barFill={Math.min(1, 0.4 + subProgress * 0.75)} />
                    )}
                    {activeIdx === 2 && <ScreenCartao isCenter />}
                    {activeIdx === 3 && <ScreenAjuda isCenter chatProgress={subProgress} />}
                  </div>
                </div>

                {/* RIGHT SLOT (gracefully exits on Tab 04 Atendimento) */}
                <div
                  className={`hidden shrink-0 rounded-[34px] border-[3px] border-white bg-[#17121f] p-[6px] shadow-[0_28px_60px_rgba(68,14,122,0.28)] transition-all duration-500 md:block ${
                    activeIdx === 3
                      ? 'pointer-events-none w-0 scale-90 overflow-hidden border-0 p-0 opacity-0'
                      : 'w-[206px] opacity-100 lg:w-[234px]'
                  }`}
                >
                  <div className="h-[410px] overflow-hidden rounded-[28px] lg:h-[452px]">
                    {activeIdx === 0 && <ScreenCaixinhas barFill={0.75} />}
                    {activeIdx === 1 && <ScreenCartao />}
                    {activeIdx === 2 && <ScreenAjuda />}
                  </div>
                </div>
              </div>

              {/* =================================================================
                  DYNAMIC FLOATING 3D POP-OUTS PER TAB (exact frames 001 -> 010!)
                 ================================================================= */}

              {/* TAB 01 — PIX POP-OUTS */}
              {activeIdx === 0 && (
                <>
                  <div className="pointer-events-none absolute left-[3%] top-[5%] z-30 hidden md:block lg:left-[11%] lg:top-[6%]">
                    <div className="animate-float-slow flex -rotate-3 items-center gap-3 rounded-[22px] bg-white px-4 py-3 shadow-[0_22px_48px_rgba(58,10,102,0.28)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16a34a] text-[16px] font-bold text-white">
                        ↓
                      </span>
                      <div className="leading-tight">
                        <p className="text-[11px] font-medium text-zinc-500">Pix recebido</p>
                        <p className="font-display text-[17px] font-extrabold text-[#120a1c]">
                          + R$ 250,00
                        </p>
                        <p className="text-[10.5px] text-zinc-500">de Lucas Almeida</p>
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute bottom-[4%] left-[15%] z-30 hidden md:block lg:bottom-[8%] lg:left-[21%]">
                    <div className="animate-float-slow-alt">
                      <GlossyPixEmblem3D />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute right-[1%] top-[54%] z-30 hidden md:block lg:right-[6%]">
                    <div className="animate-float-slow-alt flex rotate-2 items-center gap-3 rounded-[22px] bg-white px-4 py-3 shadow-[0_22px_48px_rgba(58,10,102,0.28)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#820ad1] text-[15px] font-bold text-white">
                        ✓
                      </span>
                      <div className="leading-tight">
                        <p className="text-[11px] font-medium text-zinc-500">Pix enviado</p>
                        <p className="font-display text-[17px] font-extrabold text-[#120a1c]">
                          R$ 120,00
                        </p>
                        <p className="text-[10.5px] text-zinc-500">para Ana Souza</p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* TAB 02 — CAIXINHAS POP-OUTS (exact frames 006–007!) */}
              {activeIdx === 1 && (
                <>
                  <div className="pointer-events-none absolute left-[3%] top-[5%] z-30 hidden md:block lg:left-[10%] lg:top-[6%]">
                    <div className="animate-float-slow flex -rotate-3 items-center gap-3.5 rounded-[22px] bg-white px-4 py-3 shadow-[0_22px_48px_rgba(58,10,102,0.28)]">
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                        <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90">
                          <circle cx="22" cy="22" r="17" fill="none" stroke="#ede9fe" strokeWidth="4.5" />
                          <circle
                            cx="22"
                            cy="22"
                            r="17"
                            fill="none"
                            stroke="#820ad1"
                            strokeWidth="4.5"
                            strokeDasharray="107"
                            strokeDashoffset="24"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute text-[10.5px] font-extrabold text-[#120a1c]">
                          78%
                        </span>
                      </div>
                      <div className="leading-tight">
                        <p className="text-[11px] font-medium text-zinc-500">Viagem</p>
                        <p className="font-display text-[17px] font-extrabold text-[#120a1c]">
                          R$ 4.680,00
                        </p>
                        <p className="text-[10.5px] text-zinc-500">de R$ 6.000,00</p>
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute bottom-[5%] left-[12%] z-30 hidden md:block lg:bottom-[8%] lg:left-[19%]">
                    <div className="animate-float-slow-alt">
                      <CaixinhasPhotoFan />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute right-[3%] top-[50%] z-30 hidden md:block lg:right-[10%]">
                    <div className="animate-float-slow-alt flex rotate-2 items-center gap-3 rounded-[22px] bg-white px-4 py-3 shadow-[0_22px_48px_rgba(58,10,102,0.28)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16a34a] text-[15px] font-bold text-white">
                        ↗
                      </span>
                      <div className="leading-tight">
                        <p className="text-[11px] font-medium text-zinc-500">Rendimento</p>
                        <p className="font-display text-[17px] font-extrabold text-[#120a1c]">
                          + R$ 38,12
                        </p>
                        <p className="text-[10.5px] text-zinc-500">na Caixinha Viagem</p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* TAB 03 — CARTÃO POP-OUTS (exact frame 008!) */}
              {activeIdx === 2 && (
                <>
                  <div className="pointer-events-none absolute left-[4%] top-[6%] z-30 hidden md:block lg:left-[11%]">
                    <div className="animate-float-slow flex -rotate-3 items-center gap-3 rounded-[22px] bg-white px-4 py-3 shadow-[0_22px_48px_rgba(58,10,102,0.28)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#820ad1] text-[15px] text-white">
                        🛍
                      </span>
                      <div className="leading-tight">
                        <p className="text-[11px] font-medium text-zinc-500">Compra aprovada</p>
                        <p className="font-display text-[17px] font-extrabold text-[#120a1c]">
                          R$ 18,90
                        </p>
                        <p className="text-[10.5px] text-zinc-500">Padaria Central</p>
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute right-[5%] top-[2%] z-30 hidden md:block lg:right-[13%]">
                    <div className="animate-float-slow-alt w-[198px] rotate-[3deg] rounded-[22px] bg-white px-5 py-3.5 shadow-[0_22px_48px_rgba(58,10,102,0.28)]">
                      <p className="text-[11px] font-medium text-zinc-500">Limite do cartão</p>
                      <p className="font-display text-[20px] font-extrabold text-[#120a1c]">
                        R$ 5.000
                      </p>
                      <div className="relative mt-2.5 h-1.5 w-full rounded-full bg-purple-100">
                        <div className="h-full w-[92%] rounded-full bg-[#820ad1]" />
                        <span className="absolute right-[4%] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#820ad1] shadow-[0_0_0_3px_white]" />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* TAB 04 — ATENDIMENTO POP-OUTS (flanking the single centered chat phone!) */}
              {activeIdx === 3 && (
                <>
                  <div className="pointer-events-none absolute left-[6%] top-[10%] z-30 hidden md:block lg:left-[12%]">
                    <div className="animate-float-slow flex -rotate-3 items-center gap-3 rounded-[22px] border border-white/80 bg-white/92 px-4 py-3 backdrop-blur-md shadow-[0_22px_48px_rgba(58,10,102,0.24)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8b18e6]">
                        <span className="nu-logo-mask h-4 w-7 bg-white" />
                      </span>
                      <div className="leading-tight">
                        <p className="text-[10.5px] font-medium text-zinc-500">Nubank</p>
                        <p className="font-display text-[16px] font-extrabold text-[#150724]">
                          Oi, João!
                        </p>
                        <p className="text-[10.5px] text-zinc-500">Como posso ajudar?</p>
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute bottom-[8%] left-[11%] z-30 hidden md:block lg:bottom-[10%] lg:left-[17%]">
                    <div className="animate-float-slow-alt">
                      <GlossyChatBubble3D />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute right-[8%] top-[54%] z-30 hidden md:block lg:right-[14%]">
                    <div className="animate-float-slow-alt rotate-2">
                      <span
                        className="font-display text-[15px] font-extrabold tracking-tight text-[#150724]"
                        style={{
                          textShadow:
                            '0 4px 18px rgba(255,255,255,0.95), 0 8px 26px rgba(92,16,162,0.42)',
                        }}
                      >
                        Online agora
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* 4 Interactive Pills with Live Horizontal Purple Progress Fill */}
            <div className="relative z-10 mt-8 flex flex-col items-center text-center sm:mt-10">
              <div
                role="tablist"
                aria-label="Recursos da conta Nubank"
                className="flex flex-wrap items-center justify-center gap-2.5"
              >
                {APP_TABS.map((tab, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => scrollToTab(idx)}
                      className={`relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-[13.5px] font-semibold backdrop-blur-md transition-all duration-300 ${
                        isActive
                          ? 'bg-[#a445f7] text-white shadow-[0_10px_28px_rgba(123,15,214,0.42)]'
                          : 'border border-white/75 bg-white/82 text-[#150724] shadow-[0_6px_20px_rgba(74,16,130,0.14)] hover:-translate-y-0.5 hover:bg-white'
                      }`}
                    >
                      {/* Live Scroll-Linked Fill Wipe inside Active Pill */}
                      <span
                        ref={(el) => {
                          pillFillRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left bg-[#7b0fd6]"
                        style={{ transform: isActive ? 'scaleX(0.35)' : 'scaleX(0)' }}
                      />
                      <span
                        className={`relative z-10 text-[11.5px] font-bold ${
                          isActive ? 'text-[#efd6ff]' : 'text-[#7b0fd6]/65'
                        }`}
                      >
                        {tab.num}
                      </span>
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 max-w-[560px]">
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.35rem)] font-extrabold tracking-[-0.03em] text-[#150724]">
                  {currentTab.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#281140]/85 sm:text-[15.5px]">
                  {currentTab.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
