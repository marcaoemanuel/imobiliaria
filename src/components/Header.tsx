import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TransactionPurpose } from '../data/properties';

interface HeaderProps {
  onSelectPurpose: (purpose: TransactionPurpose | 'Todos') => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Header({ onSelectPurpose, onScrollToSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string, purpose?: TransactionPurpose | 'Todos') => {
    setMobileMenuOpen(false);
    if (purpose) {
      onSelectPurpose(purpose);
    }
    onScrollToSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DDD0] bg-[#F9F7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zona 1: Logo e palavra-marca em linha única */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#112A22] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#112A22]"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 shrink-0 text-[#112A22]"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M8 22V13.5L16 7.5L24 13.5V22"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.5 22V16.5H18.5V22"
              stroke="#B89658"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap">
            Casa Nobre
          </span>
        </a>

        {/* Zona 2: Links de navegação em linha única */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-sm font-medium text-[#35463F] lg:flex"
        >
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('inicio');
            }}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#112A22] hover:underline hover:decoration-[#B89658] hover:underline-offset-4"
          >
            Início
          </a>
          <a
            href="#imoveis"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('imoveis', 'Todos');
            }}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#112A22] hover:underline hover:decoration-[#B89658] hover:underline-offset-4"
          >
            Imóveis
          </a>
          <a
            href="#imoveis"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('imoveis', 'Comprar');
            }}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#112A22] hover:underline hover:decoration-[#B89658] hover:underline-offset-4"
          >
            Comprar
          </a>
          <a
            href="#imoveis"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('imoveis', 'Alugar');
            }}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#112A22] hover:underline hover:decoration-[#B89658] hover:underline-offset-4"
          >
            Alugar
          </a>
          <a
            href="#sobre-nos"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('sobre-nos');
            }}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#112A22] hover:underline hover:decoration-[#B89658] hover:underline-offset-4"
          >
            Sobre nós
          </a>
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contato');
            }}
            className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#112A22] hover:underline hover:decoration-[#B89658] hover:underline-offset-4"
          >
            Contato
          </a>
        </nav>

        {/* Zona 3: Ação principal única */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('imoveis', 'Todos')}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#112A22] px-5 py-2.5 text-sm font-medium text-[#F9F7F2] transition-colors duration-150 hover:bg-[#1A3A2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112A22] sm:inline-flex"
          >
            Encontre seu imóvel
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2DDD0] bg-white text-[#112A22] transition-colors hover:bg-[#EFECE4] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Móvel */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2DDD0] bg-[#F9F7F2] px-4 py-4 lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick('inicio')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#14221D] hover:bg-[#EFECE4]"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('imoveis', 'Todos')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#14221D] hover:bg-[#EFECE4]"
            >
              Imóveis
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('imoveis', 'Comprar')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#14221D] hover:bg-[#EFECE4]"
            >
              Comprar
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('imoveis', 'Alugar')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#14221D] hover:bg-[#EFECE4]"
            >
              Alugar
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('sobre-nos')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#14221D] hover:bg-[#EFECE4]"
            >
              Sobre nós
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('contato')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#14221D] hover:bg-[#EFECE4]"
            >
              Contato
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNavClick('imoveis', 'Todos')}
                className="w-full rounded-lg bg-[#112A22] px-4 py-3 text-center text-sm font-medium text-[#F9F7F2]"
              >
                Encontre seu imóvel
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
