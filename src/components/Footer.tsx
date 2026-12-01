import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AGENCY_INFO, TransactionPurpose } from '../data/properties';

interface FooterProps {
  onSelectPurpose: (purpose: TransactionPurpose | 'Todos') => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Footer({ onSelectPurpose, onScrollToSection }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!privacyOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [privacyOpen]);

  const handleLink = (sectionId: string, purpose?: TransactionPurpose | 'Todos') => {
    if (purpose) onSelectPurpose(purpose);
    onScrollToSection(sectionId);
  };

  return (
    <footer className="border-t border-[#1D3E33] bg-[#0B1B16] text-[#EFECE4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Institucional */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 text-[#F9F7F2]">
              <svg
                viewBox="0 0 32 32"
                className="h-7 w-7 shrink-0"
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
                  stroke="#C9A96E"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-2xl font-semibold tracking-tight">
                {AGENCY_INFO.legalName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EFECE4]/75">
              Curadoria imobiliária fictícia com foco em arquitetura residencial
              e corporativa, atendimento consultivo e clareza em cada
              negociação.
            </p>
            <p className="mt-4 text-xs text-[#C9A96E]">
              {AGENCY_INFO.creciPlaceholder}
            </p>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#C9A96E] uppercase">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EFECE4]/80">
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('inicio')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('imoveis', 'Todos')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Imóveis em destaque
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('imoveis', 'Comprar')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Comprar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('imoveis', 'Alugar')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Alugar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('sobre-nos')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Sobre nós
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('contato')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contato placeholder */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#C9A96E] uppercase">
              Contato ilustrativo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EFECE4]/80">
              <li className="tabular-nums">{AGENCY_INFO.phoneDisplay}</li>
              <li>{AGENCY_INFO.email}</li>
              <li>{AGENCY_INFO.address}</li>
              <li className="text-xs text-[#EFECE4]/60">
                {AGENCY_INFO.openingHours}
              </li>
            </ul>
          </div>

          {/* Redes sociais placeholder e Privacidade */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#C9A96E] uppercase">
              Redes e Legal
            </h3>
            <div className="mt-4 flex flex-col items-start gap-2.5 text-sm text-[#EFECE4]/80">
              {['Instagram', 'LinkedIn', 'YouTube'].map((network) => (
                <button
                  key={network}
                  type="button"
                  onClick={() =>
                    setSocialNotice(
                      `Perfil ilustrativo no ${network} (espaço reservado para link oficial da imobiliária).`,
                    )
                  }
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  {network}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="mt-2 cursor-pointer text-xs font-medium text-[#C9A96E] underline underline-offset-4 hover:text-[#F9F7F2]"
              >
                Política de Privacidade
              </button>
            </div>
            {socialNotice && (
              <p className="mt-3 text-xs leading-relaxed text-[#C9A96E]">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        {/* Rodapé legal e aviso de demonstração */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#EFECE4]/15 pt-8 text-xs text-[#EFECE4]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {AGENCY_INFO.legalName}. Todos os
            direitos reservados.
          </p>
          <p className="max-w-xl sm:text-right">
            Conteúdo demonstrativo: imóveis, preços, endereços, contatos e
            CRECI exibidos são fictícios e editáveis.
          </p>
        </div>
      </div>

      {/* Modal de Política de Privacidade */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B16]/80 p-4 backdrop-blur-sm"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E2DDD0] bg-[#F9F7F2] p-6 text-[#14221D] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Fechar política de privacidade"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#EFECE4] text-[#112A22] hover:bg-[#E2DDD0]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3
              id="privacy-modal-title"
              className="font-display text-2xl font-semibold text-[#112A22]"
            >
              Política de Privacidade (Modelo Demonstrativo)
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4C5D56]">
              <p>
                Este website é uma apresentação comercial intermediária de
                demonstração da imobiliária fictícia{' '}
                <strong>{AGENCY_INFO.legalName}</strong>.
              </p>
              <p>
                Os dados preenchidos no formulário de contato permanecem apenas
                na sessão atual do navegador para simular o envio e a validação
                de atendimento, não sendo transmitidos nem armazenados em bases
                externas.
              </p>
              <p>
                Ao adaptar este projeto para uso comercial real, substitua os
                textos institucionais, o número de telefone, o endereço físico e
                o registro CRECI editável pelas informações oficiais da sua
                empresa, em conformidade com a LGPD (Lei nº 13.709/2018).
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="cursor-pointer rounded-lg bg-[#112A22] px-5 py-2 text-sm font-semibold text-[#F9F7F2]"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
