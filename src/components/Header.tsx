import { forwardRef } from 'react';

export type NavTarget = 'topo' | 'conta' | 'camadas' | 'ultravioleta' | 'abrir' | 'app';

interface HeaderProps {
  theme: 'dark' | 'light';
  onNavigate: (target: NavTarget) => void;
}

const NAV_ITEMS: { label: string; id: NavTarget }[] = [
  { label: 'Conta', id: 'conta' },
  { label: 'Cartão', id: 'camadas' },
  { label: 'Ultravioleta', id: 'ultravioleta' },
  { label: 'Abrir', id: 'abrir' },
];

export const Header = forwardRef<HTMLElement, HeaderProps>(function Header(
  { theme, onNavigate },
  ref,
) {
  const isLight = theme === 'light';

  return (
    <header
      ref={ref}
      className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-5 will-change-transform"
    >
      <nav
        aria-label="Navegação principal"
        className={`flex items-center gap-4 rounded-full border py-2 pl-5 pr-2 backdrop-blur-xl transition-all duration-300 sm:gap-7 ${
          isLight
            ? 'border-[#8b18e6]/[0.14] bg-[#faf4fe]/82 shadow-[0_14px_38px_rgba(64,14,116,0.14),inset_0_1px_0_rgba(255,255,255,0.92)]'
            : 'border-[#e2b6ff]/[0.15] bg-[#0a0417]/78 shadow-[0_16px_44px_rgba(2,0,10,0.68),0_0_30px_rgba(139,24,230,0.22),inset_0_1px_0_rgba(243,224,255,0.12)]'
        }`}
      >
        <button
          type="button"
          onClick={() => onNavigate('topo')}
          className="cursor-pointer transition-transform duration-300 hover:scale-105 focus:outline-none"
          aria-label="Nubank — Voltar ao início"
        >
          <span
            className={`nu-logo-mask block h-[22px] w-[38px] transition-colors duration-300 ${
              isLight ? 'bg-[#7b0fd6]' : 'bg-white'
            }`}
          />
        </button>

        <ul className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`cursor-pointer text-[13.5px] font-medium transition-colors duration-200 ${
                  isLight
                    ? 'text-[#150724]/82 hover:text-[#7b0fd6]'
                    : 'text-[#e9daf8]/85 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onNavigate('abrir')}
          className="cursor-pointer rounded-full bg-gradient-to-r from-[#8b18e6] to-[#7310c4] px-5 py-2 text-[13.5px] font-semibold text-white shadow-[0_0_24px_rgba(139,24,230,0.58),inset_0_1px_0_rgba(255,255,255,0.32)] transition-all duration-300 hover:from-[#a12eff] hover:to-[#8b18e6] hover:shadow-[0_0_32px_rgba(176,84,255,0.75)]"
        >
          Abrir conta
        </button>
      </nav>
    </header>
  );
});
