import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import type { NavTarget } from './Header';
import { prefersReducedMotion } from '../utils/webgl';
import { FloatingShowcaseCard } from './FinalClimaxSection';

gsap.registerPlugin(ScrollTrigger);

interface OpeningStepsAndFooterProps {
  lenisRef: React.MutableRefObject<Lenis | null>;
  onHeaderThemeChange: (theme: 'dark' | 'light') => void;
  onNavigate: (target: NavTarget) => void;
}

interface StepInfo {
  idx: 0 | 1 | 2;
  num: '01' | '02' | '03';
  badge: string;
  title: string;
  shortDesc: string;
  statusTag: string;
  scrollTarget: number;
}

const STEPS: StepInfo[] = [
  {
    idx: 0,
    num: '01',
    badge: 'Passo 01',
    title: 'Baixe o app grátis',
    shortDesc: 'Instale o Nubank na App Store ou Google Play em segundos e comece sem burocracia.',
    statusTag: 'App Store',
    scrollTarget: 0.18,
  },
  {
    idx: 1,
    num: '02',
    badge: 'Passo 02',
    title: 'Confirme seus dados',
    shortDesc: 'Digite seu CPF, fotografe seu documento e tire uma selfie rápida, sem filas nem agência.',
    statusTag: 'Validação',
    scrollTarget: 0.38,
  },
  {
    idx: 2,
    num: '03',
    badge: 'Passo 03',
    title: 'Comece a usar hoje',
    shortDesc: 'Conta aprovada na hora, Pix liberado e cartão virtual pronto antes do físico chegar.',
    statusTag: 'Liberado',
    scrollTarget: 0.54,
  },
];

/* ============================================================================
   LIVE INTERACTIVE ACCOUNT CREATION SCREENS INSIDE THE PURPLE METALLIC IPHONE
   ============================================================================ */

function PhoneLiveStatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between px-4 pb-1.5 pt-2.5 text-[9.5px] font-bold ${
        dark ? 'text-white' : 'text-[#150724]'
      }`}
    >
      <span>9:41</span>
      <span className="h-[16px] w-[72px]" />
      <span className="flex items-center gap-1">
        <svg viewBox="0 0 16 12" fill="currentColor" className="h-2.5 w-3">
          <rect x="0" y="8" width="2.4" height="4" rx="0.6" />
          <rect x="4" y="5.5" width="2.4" height="6.5" rx="0.6" />
          <rect x="8" y="3" width="2.4" height="9" rx="0.6" />
          <rect x="12" y="0.5" width="2.4" height="11.5" rx="0.6" />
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

/** PASSO 01 NA PRÁTICA: App Store -> Baixando -> Instalado -> Abrindo Nubank */
function LiveStep01Screen({ localP }: { localP: number }) {
  const isInstalling = localP >= 0.22 && localP < 0.72;
  const isInstalled = localP >= 0.72;
  const isOpeningApp = localP >= 0.85;
  const pct = Math.min(100, Math.max(0, Math.round(((localP - 0.22) / 0.5) * 100)));

  if (isOpeningApp) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#7b0fd6] via-[#8b18e6] to-[#4e088f] px-5 pb-7 pt-2 text-white">
        <PhoneLiveStatusBar dark />
        <div className="flex flex-col items-center text-center">
          <img
            src="/assets/card/nu-logo.png"
            alt="Nubank"
            className="h-11 w-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.3)]"
          />
          <p className="mt-4 font-display text-[17px] font-extrabold leading-tight">
            Um mundo financeiro sem burocracia.
          </p>
          <p className="mt-1.5 text-[10.5px] text-purple-100/85">
            Vamos abrir sua conta em menos de 3 minutos.
          </p>
        </div>
        <div className="w-full rounded-full bg-white py-2.5 text-center text-[11.5px] font-extrabold text-[#7b0fd6] shadow-[0_12px_28px_rgba(18,4,36,0.3)]">
          Começar cadastro →
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#faf8fd] px-4 pb-5 pt-1 text-[#150724]">
      <div>
        <PhoneLiveStatusBar />

        <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-[#7b0fd6]">
          <span>‹ Buscar</span>
          <span className="rounded-full bg-[#f0e4fc] px-2 py-0.5 text-[9px] font-bold">App Store</span>
        </div>

        <div className="mt-3.5 flex items-center gap-3">
          <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#9824f5] via-[#8b18e6] to-[#6209ab] shadow-[0_10px_22px_rgba(123,15,214,0.35)]">
            <img src="/assets/card/nu-logo.png" alt="Nu" className="h-6 w-auto" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-display text-[14.5px] font-extrabold leading-tight text-[#150724]">
              Nubank: Conta e Cartão
            </h4>
            <p className="mt-0.5 text-[10px] font-medium text-zinc-500">Nu Pagamentos S.A.</p>

            <div className="mt-2 flex items-center gap-2">
              {isInstalling ? (
                <div className="flex items-center gap-2">
                  <div className="relative flex h-6 w-6 items-center justify-center">
                    <svg viewBox="0 0 28 28" className="h-full w-full -rotate-90">
                      <circle cx="14" cy="14" r="11" fill="none" stroke="#e9d5ff" strokeWidth="2.6" />
                      <circle
                        cx="14"
                        cy="14"
                        r="11"
                        fill="none"
                        stroke="#8b18e6"
                        strokeWidth="2.6"
                        strokeDasharray="69.1"
                        strokeDashoffset={(69.1 * (1 - pct / 100)).toFixed(1)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="h-1.5 w-1.5 rounded-[1px] bg-[#8b18e6]" />
                  </div>
                  <span className="text-[10.5px] font-extrabold text-[#7b0fd6]">{pct}%</span>
                </div>
              ) : isInstalled ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#7b0fd6] px-4 py-1 text-[10.5px] font-bold text-white shadow-[0_6px_16px_rgba(123,15,214,0.35)]">
                  <span>Abrir</span>
                  <span>✓</span>
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-[#8b18e6] px-4 py-1 text-[10.5px] font-bold text-white shadow-[0_6px_16px_rgba(139,24,230,0.35)]">
                  Obter
                </span>
              )}
              <span className="text-[9px] text-zinc-400">Grátis</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 divide-x divide-black/[0.06] border-y border-black/[0.06] py-2.5 text-center">
          <div>
            <p className="text-[11px] font-extrabold text-[#150724]">4,9 ★</p>
            <p className="text-[8.5px] text-zinc-400">4,2M notas</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-[#150724]">#1</p>
            <p className="text-[8.5px] text-zinc-400">Finanças</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold text-[#150724]">100M+</p>
            <p className="text-[8.5px] text-zinc-400">Clientes</p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#8b18e6]/12 bg-gradient-to-br from-[#f3e6ff] to-[#e4c2ff] p-3.5">
          <div className="flex items-center justify-between text-[10px] font-bold text-[#46137a]">
            <span>{isInstalled ? 'Instalação concluída' : isInstalling ? 'Baixando app...' : 'Pronto para instalar'}</span>
            <span>{isInstalled ? '100%' : `${pct}%`}</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8b18e6] to-[#b54cff] transition-all duration-150"
              style={{ width: `${isInstalled ? 100 : Math.max(8, pct)}%` }}
            />
          </div>
          <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-white/85 p-2.5 shadow-sm">
            <img
              src="/assets/card/card-front.jpg"
              alt=""
              className="h-9 w-14 rounded-md object-cover shadow"
            />
            <div className="leading-tight">
              <p className="text-[10px] font-extrabold text-[#150724]">Conta + Cartão</p>
              <p className="text-[8.5px] text-zinc-500">Sem anuidade e 100% digital</p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-[9.5px] font-semibold text-[#7b0fd6]/75">
        Passo 01 · Download instantâneo
      </p>
    </div>
  );
}

/** PASSO 02 NA PRÁTICA: CPF auto-preenchido -> Scan de Documento -> Selfie Biométrica */
function LiveStep02Screen({ localP }: { localP: number }) {
  if (localP < 0.36) {
    const fill = Math.min(1, localP / 0.3);
    const cpfFull = '482.910.374-09';
    const nameFull = 'João Vitor Silva';
    const cpfShown = cpfFull.slice(0, Math.max(3, Math.round(cpfFull.length * fill)));
    const nameShown = nameFull.slice(0, Math.max(4, Math.round(nameFull.length * Math.max(0, (fill - 0.2) / 0.8))));

    return (
      <div className="flex h-full w-full flex-col justify-between bg-white px-4 pb-5 pt-1 text-[#150724]">
        <div>
          <PhoneLiveStatusBar />
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-purple-100">
            <div className="h-full w-[38%] rounded-full bg-[#8b18e6]" />
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#7b0fd6]">
            Cadastro rápido
          </p>
          <h4 className="mt-1 font-display text-[17px] font-extrabold leading-tight text-[#150724]">
            Qual é o seu CPF?
          </h4>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-[#8b18e6]/35 bg-[#faf4fe] px-3 py-2.5">
              <p className="text-[9px] font-semibold text-zinc-500">CPF</p>
              <div className="mt-0.5 flex items-center justify-between">
                <span className="font-display text-[14px] font-extrabold tracking-wide text-[#150724]">
                  {cpfShown}
                  {fill < 0.95 && <span className="animate-pulse text-[#8b18e6]">|</span>}
                </span>
                {fill > 0.85 && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white">
                    ✓
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-black/[0.08] bg-[#f7f5fa] px-3 py-2.5">
              <p className="text-[9px] font-semibold text-zinc-500">Nome completo</p>
              <div className="mt-0.5 flex items-center justify-between">
                <span className="text-[12.5px] font-bold text-[#150724]">{nameShown || '...'}</span>
                {fill > 0.9 && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white">
                    ✓
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-black/[0.06] bg-[#f7f5fa] px-3 py-2">
              <p className="text-[9px] font-semibold text-zinc-500">E-mail</p>
              <p className="mt-0.5 text-[11px] font-semibold text-zinc-700">joao.vitor@email.com</p>
            </div>
          </div>
        </div>

        <div className="rounded-full bg-[#8b18e6] py-2.5 text-center text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(139,24,230,0.35)]">
          Continuar para documento →
        </div>
      </div>
    );
  }

  if (localP < 0.72) {
    const scanP = (localP - 0.36) / 0.36;
    const isScanned = scanP > 0.74;
    const beamY = -36 + Math.sin(scanP * Math.PI * 2.5) * 34;

    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0e051d] px-4 pb-5 pt-1 text-white">
        <div>
          <PhoneLiveStatusBar dark />
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[70%] rounded-full bg-[#c66bff]" />
          </div>
          <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-wider text-[#e2b6ff]">
            Foto do documento
          </p>
          <h4 className="mt-1 text-center font-display text-[15px] font-extrabold">
            Posicione seu RG ou CNH
          </h4>
        </div>

        <div className="relative mx-auto flex h-[142px] w-[204px] items-center justify-center">
          <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-lg border-l-2 border-t-2 border-[#d896ff]" />
          <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-lg border-r-2 border-t-2 border-[#d896ff]" />
          <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-lg border-b-2 border-l-2 border-[#d896ff]" />
          <span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-lg border-b-2 border-r-2 border-[#d896ff]" />

          <div className="flex h-[106px] w-[174px] items-center gap-3 rounded-xl border border-white/15 bg-white/95 px-3.5 text-[#150724] shadow-[0_14px_30px_rgba(0,0,0,0.5)]">
            <div className="flex h-12 w-10 shrink-0 items-center justify-center rounded-md bg-[#e8d2fb] text-[#7b0fd6]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 opacity-75">
                <circle cx="12" cy="8.5" r="3.5" />
                <path d="M5.5 19c1.2-3.4 3.5-5 6.5-5s5.3 1.6 6.5 5" />
              </svg>
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-[85%] rounded-full bg-zinc-300" />
              <div className="h-2 w-[62%] rounded-full bg-zinc-200" />
              <div className="h-2 w-[48%] rounded-full bg-[#8b18e6]" />
            </div>
          </div>

          {!isScanned && (
            <div
              className="pointer-events-none absolute inset-x-2 h-[2.5px] rounded-full bg-[#d896ff] shadow-[0_0_16px_#c66bff,0_0_26px_#8b18e6]"
              style={{ transform: `translateY(${beamY.toFixed(1)}px)` }}
            />
          )}
        </div>

        <div
          className={`rounded-full py-2 text-center text-[11px] font-bold transition-colors ${
            isScanned
              ? 'bg-emerald-500 text-white shadow-[0_8px_22px_rgba(16,185,129,0.45)]'
              : 'border border-white/20 bg-white/10 text-purple-100'
          }`}
        >
          {isScanned ? 'Documento validado ✓' : 'Lendo dados automaticamente...'}
        </div>
      </div>
    );
  }

  const selfieP = Math.min(1, (localP - 0.72) / 0.24);
  const verified = selfieP > 0.78;
  const dashOffset = 282.7 * (1 - selfieP);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0e051d] px-4 pb-5 pt-1 text-white">
      <div>
        <PhoneLiveStatusBar dark />
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-full rounded-full bg-emerald-400" />
        </div>
        <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-wider text-[#e2b6ff]">
          Prova de vida
        </p>
        <h4 className="mt-1 text-center font-display text-[15px] font-extrabold">
          Selfie de segurança
        </h4>
      </div>

      <div className="relative mx-auto flex h-[132px] w-[132px] items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={verified ? '#34d399' : '#c66bff'}
            strokeWidth="4.5"
            strokeDasharray="282.7"
            strokeDashoffset={dashOffset.toFixed(1)}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex h-[96px] w-[96px] items-center justify-center rounded-full bg-gradient-to-b from-[#2f1059] to-[#16072c]">
          {verified ? (
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-[22px] font-bold text-white shadow-[0_0_24px_rgba(16,185,129,0.65)]">
              ✓
            </span>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="#e2b6ff" strokeWidth="1.5" className="h-11 w-11 opacity-85">
              <circle cx="12" cy="8.5" r="3.6" />
              <path d="M5.5 19c1.2-3.4 3.5-5 6.5-5s5.3 1.6 6.5 5" strokeLinecap="round" />
            </svg>
          )}
        </div>
      </div>

      <div
        className={`rounded-full py-2 text-center text-[11px] font-bold ${
          verified
            ? 'bg-emerald-500 text-white shadow-[0_8px_22px_rgba(16,185,129,0.45)]'
            : 'border border-white/20 bg-white/10 text-purple-100'
        }`}
      >
        {verified ? 'Identidade confirmada ✓' : 'Validando biometria...'}
      </div>
    </div>
  );
}

/** PASSO 03 NA PRÁTICA: Conta Aprovada + Cartão Virtual Pronto + Cartão Físico a Caminho */
function LiveStep03Screen({ localP }: { localP: number }) {
  const showHome = localP >= 0.32;

  if (!showHome) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#7b0fd6] via-[#8b18e6] to-[#4d078c] px-5 pb-7 pt-2 text-center text-white">
        <PhoneLiveStatusBar dark />
        <div className="flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <span className="animate-check-ripple absolute h-20 w-20 rounded-full bg-white/30" />
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#7b0fd6] shadow-[0_14px_34px_rgba(0,0,0,0.3)]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
                <path d="M5 12.5l4.5 4.5 9.5-9.5" />
              </svg>
            </span>
          </div>
          <h4 className="mt-5 font-display text-[19px] font-extrabold">Conta aprovada!</h4>
          <p className="mt-1.5 text-[11px] text-purple-100/90">
            Tudo pronto, João. Seu cartão virtual já está liberado.
          </p>
        </div>
        <span className="rounded-full bg-white/20 px-3.5 py-1 text-[10px] font-bold">
          Ativando sua conta...
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-white text-[#150724]">
      <div>
        <div className="bg-gradient-to-r from-[#7b0fd6] to-[#9824f5] px-4 pb-3.5 pt-1 text-white">
          <PhoneLiveStatusBar dark />
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[11.5px] font-extrabold">Olá, João</span>
            <span className="text-[9.5px] font-bold text-emerald-200 drop-shadow-[0_2px_8px_rgba(16,185,129,0.5)]">
              Conta ativa
            </span>
          </div>
        </div>

        <div className="px-4 py-3">
          <p className="text-[9.5px] font-semibold text-zinc-500">Limite liberado agora</p>
          <p className="font-display text-[20px] font-extrabold tracking-tight text-[#150724]">
            R$ 5.000,00
          </p>

          <div className="relative mt-3 overflow-hidden rounded-2xl shadow-[0_12px_26px_rgba(123,15,214,0.3)]">
            <img
              src="/assets/card/card-front.jpg"
              alt="Cartão virtual Nubank"
              className="aspect-[1.68/1] w-full object-cover"
            />
            <span className="absolute bottom-2 left-2.5 rounded-full bg-black/45 px-2.5 py-0.5 text-[8.5px] font-bold text-white backdrop-blur-md">
              Virtual pronto · •••• 4829
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#8b18e6]/14 bg-[#faf4fe] px-3 py-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8b18e6] text-[12px] text-white">
              ✓
            </span>
            <div className="leading-tight">
              <p className="text-[10px] font-extrabold text-[#150724]">Cartão metálico enviado</p>
              <p className="text-[8.5px] text-zinc-500">Previsão: chega em 2 dias úteis</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="rounded-full bg-[#7b0fd6] py-2 text-center text-[10.5px] font-bold text-white">
          Fazer primeiro Pix
        </div>
      </div>
    </div>
  );
}

export function OpeningStepsAndFooter({
  lenisRef,
  onHeaderThemeChange,
  onNavigate,
}: OpeningStepsAndFooterProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const leftColRef = useRef<HTMLDivElement>(null);
  const topTitleRef = useRef<HTMLDivElement>(null);
  const phoneRigRef = useRef<HTMLDivElement>(null);
  const phoneBodyRef = useRef<HTMLDivElement>(null);
  const darkOverlayRef = useRef<HTMLDivElement>(null);
  const landscapeOverlayRef = useRef<HTMLDivElement>(null);
  const landscapeInnerTextRef = useRef<HTMLDivElement>(null);
  const crispZoomPortalRef = useRef<HTMLDivElement>(null);
  const portalCopyRef = useRef<HTMLDivElement>(null);
  const beamPathRef = useRef<SVGPathElement>(null);

  // Unified Final Climax elements living INSIDE the exact same unbroken stage!
  const climaxLayerRef = useRef<HTMLDivElement>(null);
  const ceilingShadowRef = useRef<HTMLDivElement>(null);
  const bgNuRef = useRef<HTMLDivElement>(null);
  const ribbonsLeftRef = useRef<SVGSVGElement>(null);
  const ribbonsRightRef = useRef<SVGSVGElement>(null);
  const floorGlowRef = useRef<HTMLDivElement>(null);
  const cardLeftUpperRef = useRef<HTMLDivElement>(null);
  const cardLeftLowerRef = useRef<HTMLDivElement>(null);
  const cardRightUpperRef = useRef<HTMLDivElement>(null);
  const cardRightLowerRef = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState<0 | 1 | 2>(0);
  const [stepLocalP, setStepLocalP] = useState(0);
  const [screenAwake, setScreenAwake] = useState(false);

  const jumpToStep = useCallback(
    (scrollTarget: number) => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = Math.max(0, track.offsetHeight - window.innerHeight);
      const dest = track.offsetTop + maxScroll * scrollTarget;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(dest, { duration: 1.1 });
      } else {
        window.scrollTo({ top: dest, behavior: 'smooth' });
      }
    },
    [lenisRef],
  );

  // Subtle multi-plane cursor parallax for the climax 4 floating cards
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;

    const handleMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      gsap.to(bgNuRef.current, { x: nx * -16, y: ny * -10, duration: 1.2, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(cardLeftUpperRef.current, { x: nx * 12, y: ny * 9, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(cardLeftLowerRef.current, { x: nx * 20, y: ny * 14, duration: 0.85, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(cardRightUpperRef.current, { x: nx * -14, y: ny * 10, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(cardRightLowerRef.current, { x: nx * -22, y: ny * 14, duration: 0.85, ease: 'power2.out', overwrite: 'auto' });
    };

    stage.addEventListener('pointermove', handleMove, { passive: true });
    return () => stage.removeEventListener('pointermove', handleMove);
  }, []);

  // SINGLE CONTINUOUS ONE-SHOT PINNED TIMELINE:
  // 3 Steps on iPhone -> Horizontal Zoom Portal ("Sua experiência começa agora.") -> Dissolves straight into Final Climax!
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!wrapper || !track || !stage) return;

    const reducedMotion = prefersReducedMotion();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: 'top 14%',
        onEnter: () => onHeaderThemeChange('light'),
        onLeaveBack: () => onHeaderThemeChange('dark'),
      });

      if (reducedMotion) {
        setScreenAwake(true);
        setActiveStep(0);
        setStepLocalP(0.6);
        return;
      }

      // Initial states for Steps + Phone + Portal + Seamless Climax
      gsap.set(phoneRigRef.current, { x: 0, y: -120, scale: 0.92, autoAlpha: 1 });
      gsap.set(phoneBodyRef.current, { rotateY: 162, rotateZ: -4, rotateX: 6 });
      gsap.set(darkOverlayRef.current, { autoAlpha: 0 });
      gsap.set(landscapeOverlayRef.current, { autoAlpha: 0 });
      gsap.set(crispZoomPortalRef.current, { autoAlpha: 0, scale: 0.46 });
      gsap.set(portalCopyRef.current, { autoAlpha: 1, scale: 1 });

      gsap.set(climaxLayerRef.current, { autoAlpha: 0 });
      gsap.set('.climax-line', { yPercent: 115, autoAlpha: 0 });
      gsap.set('.climax-store', { y: 28, scale: 0.9, autoAlpha: 0 });
      gsap.set(bgNuRef.current, { scale: 0.86, autoAlpha: 0 });
      gsap.set([ribbonsLeftRef.current, ribbonsRightRef.current], { autoAlpha: 0, scale: 0.92 });
      gsap.set(floorGlowRef.current, { scaleX: 0.35, autoAlpha: 0 });
      gsap.set(ceilingShadowRef.current, { autoAlpha: 0 });

      gsap.set(cardLeftUpperRef.current, { xPercent: -85, yPercent: 35, autoAlpha: 0, scale: 0.82 });
      gsap.set(cardLeftLowerRef.current, { xPercent: -95, yPercent: 55, autoAlpha: 0, scale: 0.82 });
      gsap.set(cardRightUpperRef.current, { xPercent: 85, yPercent: -28, autoAlpha: 0, scale: 0.82 });
      gsap.set(cardRightLowerRef.current, { xPercent: 95, yPercent: 45, autoAlpha: 0, scale: 0.82 });

      let lastStep: 0 | 1 | 2 = 0;
      let lastAwake = false;

      // MASTER ONE-SHOT PINNED TIMELINE (0 -> 100 units)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          pin: stage,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;

            const awake = p >= 0.055;
            if (awake !== lastAwake) {
              lastAwake = awake;
              setScreenAwake(awake);
            }

            // Flip floating header back to dark as soon as obsidian zoom begins
            if (p >= 0.62) {
              onHeaderThemeChange('dark');
            } else if (p >= 0.03) {
              onHeaderThemeChange('light');
            }

            // Map scroll range [0.07 .. 0.60] across the 3 interactive steps inside the iPhone
            let nextStep: 0 | 1 | 2 = 0;
            let local = 0;

            if (p < 0.27) {
              nextStep = 0;
              local = Math.max(0, Math.min(1, (p - 0.07) / 0.20));
            } else if (p < 0.46) {
              nextStep = 1;
              local = Math.max(0, Math.min(1, (p - 0.27) / 0.19));
            } else {
              nextStep = 2;
              local = Math.max(0, Math.min(1, (p - 0.46) / 0.14));
            }

            if (nextStep !== lastStep) {
              lastStep = nextStep;
              setActiveStep(nextStep);
            }

            const q = Math.round(local * 20) / 20;
            setStepLocalP((prev) => (prev === q ? prev : q));
          },
        },
      });

      // ACT 1 (0 -> 8): iPhone descends & flips 3D from solid metallic back -> front!
      tl.to(phoneRigRef.current, { y: 0, scale: 1, duration: 8, ease: 'power2.out' }, 0);
      tl.to(phoneBodyRef.current, { rotateY: 0, rotateZ: 0, rotateX: 0, duration: 8, ease: 'power2.inOut' }, 0);

      // ACT 2..4 (10 -> 60): Subtle living 3D perspective breaths while Steps 01, 02, 03 play live
      tl.to(phoneBodyRef.current, { rotateY: -6, rotateX: 2, duration: 18, ease: 'sine.inOut' }, 10);
      tl.to(phoneBodyRef.current, { rotateY: 5, rotateX: -2, duration: 18, ease: 'sine.inOut' }, 28);
      tl.to(phoneBodyRef.current, { rotateY: 0, rotateX: 0, duration: 14, ease: 'sine.inOut' }, 46);

      // ACT 5 (60 -> 68): Left cards exit -> Dark obsidian background rises & top corners square off seamlessly -> iPhone centers & rotates horizontal (-90deg)
      tl.to([leftColRef.current, topTitleRef.current], { autoAlpha: 0, x: -46, duration: 5, ease: 'power2.in' }, 60);
      tl.to(stageRef.current, { borderTopLeftRadius: 0, borderTopRightRadius: 0, duration: 5, ease: 'power2.inOut' }, 61);
      tl.to(darkOverlayRef.current, { autoAlpha: 1, duration: 6, ease: 'power2.inOut' }, 61);
      tl.to(landscapeOverlayRef.current, { autoAlpha: 1, duration: 4, ease: 'power2.out' }, 62.5);

      tl.to(
        phoneRigRef.current,
        {
          x: () => (window.innerWidth >= 1024 ? -Math.min(285, window.innerWidth * 0.21) : 0),
          y: () => (window.innerWidth >= 1024 ? -12 : -40),
          scale: 1.06,
          duration: 6.5,
          ease: 'power2.inOut',
        },
        61,
      );
      tl.to(phoneBodyRef.current, { rotateZ: -90, rotateY: 0, rotateX: 0, duration: 6.5, ease: 'power2.inOut' }, 61);

      // ACT 6 (68 -> 76): Razor-sharp 1:1 Zoom Through Phone Screen ("Sua experiência começa agora.")
      tl.to(phoneRigRef.current, { scale: 3.6, duration: 8, ease: 'power2.in' }, 68);
      tl.to(phoneRigRef.current, { autoAlpha: 0, duration: 2.5, ease: 'power1.in' }, 73.5);
      tl.to(landscapeInnerTextRef.current, { autoAlpha: 0, duration: 1.8, ease: 'power1.out' }, 68);
      tl.to(crispZoomPortalRef.current, { autoAlpha: 1, duration: 2.2, ease: 'power1.out' }, 68.2);
      tl.to(crispZoomPortalRef.current, { scale: 1, duration: 7.5, ease: 'power2.out' }, 68.2);

      // ACT 7 (76 -> 100): ONE CONTINUOUS UNBROKEN FINALE RIGHT INSIDE THE SAME SCREEN!
      // "Sua experiência começa agora." dissolves gently out while horizon, NU monument, ribbons,
      // metallic-gradient "Seu futuro roxinho começa agora.", store pills & 4 floating cards emerge!
      tl.to(portalCopyRef.current, { autoAlpha: 0, scale: 1.12, duration: 4.5, ease: 'power2.inOut' }, 76);
      tl.to(crispZoomPortalRef.current, { autoAlpha: 0, duration: 6, ease: 'power2.inOut' }, 78);

      tl.to(climaxLayerRef.current, { autoAlpha: 1, duration: 4, ease: 'power2.out' }, 77.5);
      tl.to(floorGlowRef.current, { scaleX: 1, autoAlpha: 1, duration: 7, ease: 'power3.out' }, 78);
      tl.to(bgNuRef.current, { scale: 1, autoAlpha: 1, duration: 8, ease: 'power3.out' }, 79);
      tl.to([ribbonsLeftRef.current, ribbonsRightRef.current], { autoAlpha: 1, scale: 1, duration: 8, ease: 'power3.out' }, 80);

      tl.to('.climax-line', { yPercent: 0, autoAlpha: 1, stagger: 1.8, duration: 6, ease: 'power3.out' }, 81);
      tl.to('.climax-store', { y: 0, scale: 1, autoAlpha: 1, stagger: 1.4, duration: 5.5, ease: 'power3.out' }, 86);

      tl.to(cardLeftUpperRef.current, { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 7, ease: 'power3.out' }, 88);
      tl.to(cardRightUpperRef.current, { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 7, ease: 'power3.out' }, 89.5);
      tl.to(cardLeftLowerRef.current, { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 7.5, ease: 'power3.out' }, 91);
      tl.to(cardRightLowerRef.current, { xPercent: 0, yPercent: 0, autoAlpha: 1, scale: 1, duration: 7.5, ease: 'power3.out' }, 92.5);
      tl.to(ceilingShadowRef.current, { autoAlpha: 1, duration: 7, ease: 'power2.out' }, 92);
    }, wrapper);

    return () => ctx.revert();
  }, [onHeaderThemeChange]);

  const beamStartY = activeStep === 0 ? 78 : activeStep === 1 ? 210 : 342;
  const beamPathD = `M 0 ${beamStartY} C 92 ${beamStartY}, 104 210, 192 210`;

  return (
    <div ref={wrapperRef} className="relative z-30 -mt-[100vh] w-full">
      {/* =====================================================================
          UNIFIED ONE-SHOT STAGE: 3 STEPS IN IPHONE -> HORIZONTAL ZOOM -> FINAL CLIMAX!
         ===================================================================== */}
      <section
        id="abrir"
        ref={trackRef}
        aria-label="Abra sua conta em 3 passos no celular e conheça seu futuro roxinho"
        className="relative h-[620vh] w-full rounded-t-[36px] bg-[#faf4fe] text-[#150724] shadow-[0_-24px_80px_rgba(4,1,14,0.52)] sm:h-[660vh] sm:rounded-t-[54px]"
      >
        <div
          ref={stageRef}
          className="relative flex h-screen w-full flex-col justify-center overflow-hidden rounded-t-[36px] sm:rounded-t-[54px]"
        >
          {/* Base Pearl-Lilac Atmospheric Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="/assets/backgrounds/bg-ecosystem.jpg"
              alt=""
              className="h-full w-full object-cover object-right-top opacity-45"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(250,244,254,0.84) 0%, rgba(244,228,255,0.74) 55%, rgba(232,199,254,0.72) 100%)',
              }}
            />
          </div>

          {/* Deep Purple-to-Black Backdrop for Strong Contrast & Climax Depth */}
          <div
            ref={darkOverlayRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] opacity-0"
            style={{
              background:
                'radial-gradient(ellipse 76% 62% at 50% 42%, #520c99 0%, #240548 38%, #090214 72%, #020006 100%)',
            }}
          />

          {/* Compact Header Row (Steps 01-03) */}
          <div
            ref={topTitleRef}
            className="relative z-10 mx-auto mb-5 w-full max-w-[1160px] px-6 text-center sm:mb-7 lg:text-left"
          >
            <p className="text-[12px] font-semibold tracking-[0.02em] text-[#7b0fd6]/85">
              100% gratuito e sem agência
            </p>
            <h2 className="mt-1 font-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.04] font-extrabold tracking-[-0.038em] text-[#150724]">
              Abra sua conta em <em className="not-italic text-[#7b0fd6]">3 passos</em>
            </h2>
          </div>

          {/* Main 2-Column Connected Stage: Interactive 3 Steps (Left) <--- Glowing Beam ---> Purple Metallic iPhone (Right) */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-6 px-6 lg:grid-cols-12 lg:gap-4">
            {/* LEFT COLUMN: 3 Connected Purple-Gradient Step Cards */}
            <div ref={leftColRef} className="relative flex flex-col gap-3.5 lg:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-[29px] top-10 hidden w-[2px] bg-[#8b18e6]/15 sm:block"
              >
                <div
                  className="w-full bg-gradient-to-b from-[#8b18e6] to-[#c66bff] transition-all duration-500"
                  style={{ height: `${activeStep === 0 ? 18 : activeStep === 1 ? 55 : 100}%` }}
                />
              </div>

              {STEPS.map((step) => {
                const isActive = step.idx === activeStep;
                const isDone = step.idx < activeStep;

                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => jumpToStep(step.scrollTarget)}
                    className={`group relative flex w-full cursor-pointer items-start gap-4 rounded-[24px] border p-4 text-left backdrop-blur-xl transition-all duration-400 sm:p-5 ${
                      isActive
                        ? 'scale-[1.02] border-[#f0d4ff]/55 bg-gradient-to-br from-[#9d28f8] via-[#7c10d6] to-[#470688] text-white shadow-[0_22px_54px_rgba(104,12,184,0.38),0_0_28px_rgba(168,56,255,0.28),inset_0_1px_0_rgba(255,255,255,0.38)]'
                        : isDone
                          ? 'border-[#e2b6ff]/35 bg-gradient-to-br from-[#7c10d6]/88 via-[#5e0aa8]/88 to-[#3d0673]/90 text-white/95 shadow-[0_14px_34px_rgba(88,10,162,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:brightness-105'
                          : 'border-white/70 bg-gradient-to-br from-[#efe0ff]/92 via-[#dbb2fc]/88 to-[#c484f8]/88 text-[#1a072e] shadow-[0_12px_30px_rgba(104,12,184,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] hover:brightness-[1.03]'
                    }`}
                  >
                    <span
                      className={`relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-extrabold transition-all duration-300 ${
                        isDone
                          ? 'bg-emerald-400 text-[#0b261c] shadow-[0_0_16px_rgba(52,211,153,0.55)]'
                          : isActive
                            ? 'bg-white text-[#7b0fd6] shadow-[0_0_20px_rgba(255,255,255,0.5)]'
                            : 'border border-[#7b0fd6]/25 bg-white/80 text-[#7b0fd6]'
                      }`}
                    >
                      {isDone ? '✓' : step.num}
                    </span>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-[11px] font-bold uppercase tracking-wider ${
                          isDone
                            ? 'text-emerald-300'
                            : isActive
                              ? 'text-[#f3dcff]'
                              : 'text-[#680cb8]'
                        }`}
                      >
                        {isDone ? `${step.badge} Concluído` : step.badge}
                      </span>

                      <h3
                        className={`mt-1 font-display text-[19px] font-extrabold tracking-tight sm:text-[21px] ${
                          isActive || isDone ? 'text-white' : 'text-[#150724]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`mt-1 text-[13px] leading-[1.48] ${
                          isActive
                            ? 'text-purple-100/92'
                            : isDone
                              ? 'text-purple-100/80'
                              : 'text-[#31124f]/85'
                        }`}
                      >
                        {step.shortDesc}
                      </p>

                      {isActive && (
                        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/22">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-white via-[#f3dcff] to-[#d48eff] transition-all duration-150"
                            style={{ width: `${Math.max(10, Math.round(stepLocalP * 100))}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}

              {/* Glowing Energy Beam Connecting Active Step Card Into iPhone Bezel */}
              <svg
                aria-hidden="true"
                viewBox="0 0 192 420"
                fill="none"
                className="pointer-events-none absolute -right-[164px] top-1/2 hidden h-[420px] w-[192px] -translate-y-1/2 overflow-visible lg:block"
              >
                <defs>
                  <linearGradient id="stepBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8b18e6" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#c66bff" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#f3dcff" stopOpacity="0.95" />
                  </linearGradient>
                  <filter id="stepBeamGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  ref={beamPathRef}
                  d={beamPathD}
                  stroke="url(#stepBeamGrad)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  filter="url(#stepBeamGlow)"
                  className="transition-all duration-500"
                />
                <circle cx="192" cy="210" r="5.5" fill="#e2b6ff" filter="url(#stepBeamGlow)" />
              </svg>
            </div>

            {/* RIGHT COLUMN: REAL 3D PURPLE TITANIUM IPHONE WITH SIDE RAILS + LIVE SCREEN */}
            <div className="perspective-stage relative flex items-center justify-center lg:col-span-6">
              <div ref={phoneRigRef} className="relative z-20 will-change-transform">
                <div
                  ref={phoneBodyRef}
                  className="preserve-3d relative aspect-[332/664] w-[248px] will-change-transform sm:w-[274px] lg:w-[288px]"
                >
                  {/* 3D Extruded Purple Titanium Chassis Slices */}
                  {[-7, -5, -3, 0, 3, 5, 7].map((zLayer) => (
                    <div
                      key={zLayer}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[2px] rounded-[42px] border border-[#b566ff]/35 sm:rounded-[46px]"
                      style={{
                        transform: `translateZ(${zLayer}px)`,
                        background:
                          'linear-gradient(180deg, #5c16a8 0%, #3d0c75 30%, #7d2ae8 54%, #31095e 82%, #4e1291 100%)',
                      }}
                    />
                  ))}

                  {/* Left Metallic Side Rail (Action + Volume Buttons) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[44px] left-0 top-[44px] w-[18px] rounded-[4px]"
                    style={{
                      transform: 'translateX(-7px) rotateY(-90deg)',
                      background:
                        'linear-gradient(180deg, #4b108c 0%, #8f3bf0 18%, #3c0a73 42%, #9a45f7 66%, #390a6c 88%, #5e18ab 100%)',
                      boxShadow: 'inset 0 0 0 1px rgba(235, 206, 255, 0.35)',
                    }}
                  >
                    <span className="absolute inset-x-0 top-[18px] h-[2px] bg-[#1e043d]/80" />
                    <span className="absolute left-1/2 top-[62px] h-[22px] w-[5px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#d8a6ff] via-[#7c22de] to-[#360769] shadow-sm" />
                    <span className="absolute left-1/2 top-[100px] h-[42px] w-[5px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#d8a6ff] via-[#7c22de] to-[#360769] shadow-sm" />
                    <span className="absolute left-1/2 top-[152px] h-[42px] w-[5px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#d8a6ff] via-[#7c22de] to-[#360769] shadow-sm" />
                    <span className="absolute inset-x-0 bottom-[22px] h-[2px] bg-[#1e043d]/80" />
                  </div>

                  {/* Right Metallic Side Rail (Power Button) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[44px] right-0 top-[44px] w-[18px] rounded-[4px]"
                    style={{
                      transform: 'translateX(7px) rotateY(90deg)',
                      background:
                        'linear-gradient(180deg, #521398 0%, #9b48f8 22%, #3a0970 48%, #8f3bf0 74%, #370968 92%, #5c16a8 100%)',
                      boxShadow: 'inset 0 0 0 1px rgba(235, 206, 255, 0.35)',
                    }}
                  >
                    <span className="absolute inset-x-0 top-[18px] h-[2px] bg-[#1e043d]/80" />
                    <span className="absolute left-1/2 top-[118px] h-[66px] w-[5px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#e0b6ff] via-[#8428e6] to-[#360769] shadow-sm" />
                    <span className="absolute inset-x-0 bottom-[22px] h-[2px] bg-[#1e043d]/80" />
                  </div>

                  {/* Back Face */}
                  <div
                    className="backface-hidden absolute inset-0"
                    style={{ transform: 'rotateY(180deg) translateZ(9px)' }}
                  >
                    <img
                      src="/assets/phone/iphone-back.png"
                      alt="Traseira do iPhone roxo metálico"
                      className="h-full w-full object-contain drop-shadow-[0_34px_70px_rgba(62,10,122,0.45)]"
                    />
                  </div>

                  {/* Front Face */}
                  <div
                    className="backface-hidden relative h-full w-full"
                    style={{ transform: 'translateZ(9px)' }}
                  >
                    <img
                      src="/assets/phone/iphone-front.png"
                      alt="iPhone roxo Nubank"
                      className="pointer-events-none relative z-10 h-full w-full object-contain drop-shadow-[0_36px_74px_rgba(52,8,108,0.42)]"
                    />

                    <div
                      className={`absolute inset-x-[4.5%] inset-y-[2.1%] z-20 overflow-hidden rounded-[36px] transition-opacity duration-500 sm:rounded-[40px] ${
                        screenAwake ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {activeStep === 0 && <LiveStep01Screen localP={stepLocalP} />}
                      {activeStep === 1 && <LiveStep02Screen localP={stepLocalP} />}
                      {activeStep === 2 && <LiveStep03Screen localP={stepLocalP} />}

                      {/* Landscape Intro Overlay inside iPhone Screen */}
                      <div
                        ref={landscapeOverlayRef}
                        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden bg-[#14042b] opacity-0"
                        style={{
                          background:
                            'radial-gradient(ellipse 92% 85% at 50% 48%, #7f12de 0%, #3d0770 52%, #0c021c 100%)',
                        }}
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 300 620"
                          fill="none"
                          preserveAspectRatio="none"
                          className="absolute inset-0 h-full w-full"
                        >
                          <defs>
                            <linearGradient id="zoomSilkStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
                              <stop offset="45%" stopColor="#e2b6ff" stopOpacity="0.62" />
                              <stop offset="100%" stopColor="#8b18e6" stopOpacity="0.06" />
                            </linearGradient>
                            <linearGradient id="zoomSilkFill" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#d896ff" stopOpacity="0.28" />
                              <stop offset="60%" stopColor="#7b0fd6" stopOpacity="0.1" />
                              <stop offset="100%" stopColor="#14042b" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path d="M -20 120 C 110 180, 210 70, 320 20 L 320 260 C 200 220, 80 340, -20 290 Z" fill="url(#zoomSilkFill)" />
                          <path d="M -20 420 C 90 340, 210 470, 320 390 L 320 640 L -20 640 Z" fill="url(#zoomSilkFill)" />
                          <path d="M -20 280 C 95 210, 200 130, 320 18" stroke="url(#zoomSilkStroke)" strokeWidth="2.2" />
                          <path d="M -10 410 C 115 470, 220 535, 320 605" stroke="url(#zoomSilkStroke)" strokeWidth="2.2" />
                          <path d="M -20 510 C 80 420, 195 360, 320 315" stroke="url(#zoomSilkStroke)" strokeWidth="1.4" opacity="0.72" />
                        </svg>
                        <div
                          ref={landscapeInnerTextRef}
                          className="relative z-10 flex rotate-90 flex-col items-center text-center text-white"
                        >
                          <img
                            src="/assets/card/nu-logo.png"
                            alt="Nubank"
                            className="h-7 w-auto drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                          />
                          <p className="mt-2.5 whitespace-nowrap font-display text-[21px] font-extrabold leading-[1.06] tracking-[-0.03em] drop-shadow-[0_4px_16px_rgba(12,2,28,0.5)]">
                            Sua liberdade
                            <br />
                            começa agora.
                          </p>
                          <span className="mt-2 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-purple-200/85">
                            Conta 100% Digital
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-[3.3%] z-30 h-[17px] w-[72px] -translate-x-1/2 rounded-full bg-[#090412] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FULL-RESOLUTION 1:1 NATIVE VECTOR ZOOM PORTAL (dissolves straight into Final Climax!) */}
          <div
            ref={crispZoomPortalRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden opacity-0 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 92% 85% at 50% 48%, #7f12de 0%, #3d0770 52%, #0c021c 100%)',
            }}
          >
            <svg viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="portalSilkStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="48%" stopColor="#e2b6ff" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#8b18e6" stopOpacity="0.08" />
                </linearGradient>
                <linearGradient id="portalSilkFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d896ff" stopOpacity="0.26" />
                  <stop offset="58%" stopColor="#7b0fd6" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#14042b" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M -60 220 C 320 40, 740 310, 1500 90 L 1500 460 C 980 310, 420 560, -60 440 Z" fill="url(#portalSilkFill)" />
              <path d="M -40 720 C 340 520, 920 680, 1500 500 L 1500 940 L -40 940 Z" fill="url(#portalSilkFill)" />
              <path d="M -60 660 C 360 390, 880 210, 1500 40" stroke="url(#portalSilkStroke)" strokeWidth="2.4" />
              <path d="M 140 -40 C 480 260, 920 580, 1480 860" stroke="url(#portalSilkStroke)" strokeWidth="2.2" />
              <path d="M -40 820 C 420 690, 980 610, 1500 520" stroke="url(#portalSilkStroke)" strokeWidth="1.5" opacity="0.72" />
            </svg>

            <div ref={portalCopyRef} className="relative z-10 flex flex-col items-center px-6 text-center text-white">
              <span className="nu-logo-mask block h-[52px] w-[92px] bg-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] sm:h-[64px] sm:w-[114px]" />
              <p className="mt-5 font-display text-[clamp(2.6rem,6vw,5.1rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white drop-shadow-[0_10px_32px_rgba(12,2,28,0.55)]">
                Sua liberdade
                <br />
                começa agora.
              </p>
              <span className="mt-4 text-[12px] font-semibold uppercase tracking-[0.26em] text-[#ecd4ff]/90 sm:text-[13.5px]">
                Conta 100% Digital e Sem Anuidade
              </span>
            </div>
          </div>

          {/* =================================================================
              SEAMLESS FINAL CLIMAX LAYER — APPEARS RIGHT INSIDE THE SAME SCREEN!
             ================================================================= */}
          <div
            ref={climaxLayerRef}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center overflow-hidden text-white opacity-0"
          >
            {/* Ambient Orchid-Violet Volumetric Backlights */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-[6%] top-[6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(182,72,255,0.42)_0%,rgba(139,24,230,0.14)_46%,transparent_72%)] blur-3xl lg:h-[560px] lg:w-[560px]" />
              <div className="absolute -right-[6%] bottom-[8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.38)_0%,rgba(104,12,184,0.14)_48%,transparent_74%)] blur-3xl lg:h-[580px] lg:w-[580px]" />
            </div>

            {/* Giant Softly Blurred NU Monument */}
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

            {/* Luminous Silk Ribbons — Left */}
            <svg
              ref={ribbonsLeftRef}
              aria-hidden="true"
              viewBox="0 0 520 760"
              fill="none"
              className="pointer-events-none absolute -left-8 top-0 z-[4] h-full w-[320px] sm:w-[440px] lg:w-[540px]"
            >
              <defs>
                <linearGradient id="climaxSilkLeftFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f0abfc" stopOpacity="0.45" />
                  <stop offset="45%" stopColor="#a855f7" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#581c87" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="climaxSilkLeftEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#e879f9" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path d="M -40 -20 C 190 40, 290 190, 80 390 C -30 495, 10 640, 140 770 L -60 770 Z" fill="url(#climaxSilkLeftFill)" />
              <path
                d="M 240 -20 C 60 120, 10 290, 110 470 C 185 600, 110 695, 30 760"
                stroke="url(#climaxSilkLeftEdge)"
                strokeWidth="2.8"
                style={{ filter: 'drop-shadow(0 0 12px rgba(232,121,249,0.9))' }}
              />
              <path
                d="M 155 -20 C 10 130, -30 280, 62 455 C 125 575, 58 680, -20 750"
                stroke="url(#climaxSilkLeftEdge)"
                strokeWidth="1.6"
                opacity="0.72"
              />
            </svg>

            {/* Luminous Silk Ribbons — Right */}
            <svg
              ref={ribbonsRightRef}
              aria-hidden="true"
              viewBox="0 0 520 760"
              fill="none"
              className="pointer-events-none absolute -right-8 top-0 z-[4] h-full w-[320px] sm:w-[440px] lg:w-[540px]"
            >
              <defs>
                <linearGradient id="climaxSilkRightFill" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f0abfc" stopOpacity="0.42" />
                  <stop offset="50%" stopColor="#9333ea" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="climaxSilkRightEdge" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#c084fc" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#6b21a8" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path d="M 560 0 C 370 110, 320 290, 445 480 C 520 595, 450 695, 340 770 L 580 770 Z" fill="url(#climaxSilkRightFill)" />
              <path
                d="M 530 20 C 380 140, 355 295, 440 465 C 500 585, 430 685, 330 760"
                stroke="url(#climaxSilkRightEdge)"
                strokeWidth="2.8"
                style={{ filter: 'drop-shadow(0 0 12px rgba(216,180,254,0.9))' }}
              />
              <path
                d="M 545 110 C 425 225, 405 360, 475 510 C 515 595, 465 685, 395 760"
                stroke="url(#climaxSilkRightEdge)"
                strokeWidth="1.6"
                opacity="0.72"
              />
            </svg>

            {/* Reflective Studio Horizon Floor */}
            <div
              ref={floorGlowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[22vh] min-h-[140px]"
            >
              <div
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 2%, rgba(192,132,252,0.5) 20%, rgba(255,255,255,0.95) 50%, rgba(192,132,252,0.5) 80%, transparent 98%)',
                  boxShadow: '0 0 28px 6px rgba(192, 68, 255, 0.72), 0 0 64px 12px rgba(130, 10, 209, 0.5)',
                }}
              />
              <div
                className="h-full w-full"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 95% at 50% 0%, rgba(168,85,247,0.44) 0%, rgba(88,28,135,0.28) 42%, rgba(10,3,22,0.96) 100%)',
                }}
              />
            </div>

            {/* 4 Real 3D Extruded Metallic Cards Emerging Dramatically From Outside the Viewport Edges */}
            <div
              ref={cardLeftUpperRef}
              className="pointer-events-none absolute -left-[7%] top-[24%] z-[14] hidden will-change-transform md:block lg:-left-[5.5%] lg:top-[22%]"
            >
              <div className="animate-float-slow">
                <div
                  className="preserve-3d"
                  style={{ transform: 'perspective(1050px) rotateY(32deg) rotateX(10deg) rotateZ(13deg)' }}
                >
                  <FloatingShowcaseCard variant="nu-upper" />
                </div>
              </div>
            </div>

            <div
              ref={cardLeftLowerRef}
              className="pointer-events-none absolute -left-[8%] bottom-[7%] z-[16] hidden will-change-transform md:block lg:-left-[6%] lg:bottom-[8%]"
            >
              <div className="animate-float-slow-alt">
                <div
                  className="preserve-3d"
                  style={{ transform: 'perspective(1050px) rotateY(28deg) rotateX(-7deg) rotateZ(8deg)' }}
                >
                  <FloatingShowcaseCard variant="nu-lower" />
                </div>
              </div>
            </div>

            <div
              ref={cardRightUpperRef}
              className="pointer-events-none absolute -right-[5%] top-[8%] z-[14] hidden will-change-transform md:block lg:-right-[3.5%] lg:top-[8%]"
            >
              <div className="animate-float-slow-alt">
                <div
                  className="preserve-3d"
                  style={{ transform: 'perspective(1050px) rotateY(-30deg) rotateX(9deg) rotateZ(14deg)' }}
                >
                  <FloatingShowcaseCard variant="ultra-vertical" />
                </div>
              </div>
            </div>

            <div
              ref={cardRightLowerRef}
              className="pointer-events-none absolute -right-[7.5%] bottom-[10%] z-[16] hidden will-change-transform md:block lg:-right-[5.5%] lg:bottom-[11%]"
            >
              <div className="animate-float-slow">
                <div
                  className="preserve-3d"
                  style={{ transform: 'perspective(1050px) rotateY(-28deg) rotateX(-6deg) rotateZ(-12deg)' }}
                >
                  <FloatingShowcaseCard variant="ultra-horizontal" />
                </div>
              </div>
            </div>

            {/* Center Metallic Purple-to-Black Gradient Headline with Multi-Layer 3D Shadow Highlight */}
            <div className="relative z-20 mx-auto flex max-w-[820px] flex-col items-center px-6 text-center">
              <h2
                className="font-display text-[clamp(2.85rem,6.8vw,5.75rem)] leading-[1.01] font-extrabold tracking-[-0.04em]"
                style={{
                  filter:
                    'drop-shadow(0 6px 14px rgba(0,0,0,0.95)) drop-shadow(0 18px 36px rgba(0,0,0,0.88)) drop-shadow(0 0 28px rgba(212,138,255,0.48))',
                }}
              >
                <span className="clip-mask">
                  <span
                    className="climax-line block bg-clip-text pb-0.5 text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #ffffff 48%, #eed9ff 100%)',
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
                        'linear-gradient(180deg, #f3dfff 0%, #d49bff 42%, #9a26f2 82%, #590ba8 100%)',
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
                        'linear-gradient(180deg, #e0b0ff 0%, #9c24f5 36%, #5b0ca8 68%, #160329 94%, #05010a 100%)',
                    }}
                  >
                    começa agora.
                  </span>
                </span>
              </h2>

              <p className="climax-store mt-6 max-w-[480px] text-[14.5px] font-medium leading-relaxed text-[#e6d5f7]/88 sm:text-[16px]">
                Mais de 100 milhões de clientes já simplificaram a vida financeira. Baixe o app e
                abra sua conta gratuita em minutos.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:mt-9">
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

            {/* Dramatic Overhead Ceiling Shadow */}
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
        </div>
      </section>

      {/* SLEEK DARK ROUNDED FOOTER ANCHORED DIRECTLY AT THE VERY BOTTOM */}
      <footer className="relative z-40 -mt-8 rounded-t-[28px] border-t border-[#e2b6ff]/[0.09] bg-[#04020c] px-6 py-9 text-zinc-400 shadow-[0_-18px_50px_rgba(2,0,10,0.72)] sm:rounded-t-[40px] sm:px-12 sm:py-10">
        <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-6 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate('topo')}
            className="cursor-pointer transition-opacity hover:opacity-80"
            aria-label="Voltar ao topo"
          >
            <img src="/assets/card/nu-logo.png" alt="Nubank" className="h-6 w-auto object-contain" />
          </button>

          <ul className="flex flex-wrap items-center justify-center gap-6 text-[13px] font-medium text-zinc-300/85">
            <li>
              <button type="button" onClick={() => onNavigate('conta')} className="cursor-pointer transition-colors hover:text-white">
                Conta
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('camadas')} className="cursor-pointer transition-colors hover:text-white">
                Cartão
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('ultravioleta')} className="cursor-pointer transition-colors hover:text-white">
                Ultravioleta
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('abrir')} className="cursor-pointer transition-colors hover:text-white">
                Abrir
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('app')} className="cursor-pointer transition-colors hover:text-white">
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
