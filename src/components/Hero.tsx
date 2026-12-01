import { FormEvent, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  AGENCY_INFO,
  PropertyCategory,
  REGION_OPTIONS,
  TransactionPurpose,
} from '../data/properties';
import { SafeImage } from './ArchitecturalPlotSvg';

export interface SearchFilterValues {
  purpose: TransactionPurpose | 'Todos';
  category: PropertyCategory | 'Todos';
  region: string;
}

interface HeroProps {
  onSearchSubmit: (filters: SearchFilterValues) => void;
  onExploreClick: () => void;
  onContactClick: () => void;
}

export function Hero({
  onSearchSubmit,
  onExploreClick,
  onContactClick,
}: HeroProps) {
  const [purpose, setPurpose] = useState<TransactionPurpose | 'Todos'>('Todos');
  const [category, setCategory] = useState<PropertyCategory | 'Todos'>('Todos');
  const [region, setRegion] = useState<string>('Todas as regiões');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearchSubmit({ purpose, category, region });
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0B1B16] text-[#F9F7F2]"
    >
      {/* Imagem arquitetônica em tela ampla */}
      <div className="absolute inset-0">
        <SafeImage
          src={AGENCY_INFO.heroImage}
          alt="Residência contemporânea com fachada em madeira cumaru, vidro e piscina ao entardecer"
          className="h-full w-full object-cover object-center"
          fallbackTitle="Arquitetura residencial contemporânea"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1B16]/90 via-[#0B1B16]/65 to-[#0B1B16]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1B16]/90 via-transparent to-[#0B1B16]/35"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8 lg:pt-28 lg:pb-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#C9A96E] uppercase">
            Casa Nobre Imóveis · Portfólio ilustrativo
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.08] font-semibold tracking-tight text-balance text-[#F9F7F2]">
            Encontre o lugar perfeito para chamar de seu.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EFECE4]/90 sm:text-lg">
            Seu próximo capítulo começa com a escolha do imóvel certo. Descubra
            oportunidades para morar, investir e realizar seus planos.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#C9A96E] px-6 py-3.5 text-sm font-semibold text-[#0B1B16] transition-colors duration-150 hover:bg-[#B89658] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A96E]"
            >
              <span>Explorar imóveis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#EFECE4]/40 bg-[#0B1B16]/40 px-6 py-3.5 text-sm font-medium text-[#F9F7F2] backdrop-blur-sm transition-colors duration-150 hover:border-[#EFECE4] hover:bg-[#0B1B16]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F9F7F2]"
            >
              Fale com um corretor
            </button>
          </div>
        </div>

        {/* Barra de busca de imóveis funcional */}
        <form
          onSubmit={handleSubmit}
          aria-label="Busca rápida de imóveis"
          className="mt-12 rounded-xl border border-[#E2DDD0]/25 bg-[#F9F7F2] p-4 text-[#14221D] shadow-xl sm:p-5 lg:mt-16"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <label
                htmlFor="hero-purpose"
                className="mb-1.5 block text-xs font-semibold text-[#35463F]"
              >
                Comprar ou alugar
              </label>
              <select
                id="hero-purpose"
                value={purpose}
                onChange={(e) =>
                  setPurpose(e.target.value as TransactionPurpose | 'Todos')
                }
                className="h-11 w-full rounded-lg border border-[#E2DDD0] bg-white px-3 text-sm font-medium text-[#14221D] focus:border-[#112A22] focus:outline-none"
              >
                <option value="Todos">Comprar ou alugar</option>
                <option value="Comprar">Comprar</option>
                <option value="Alugar">Alugar</option>
              </select>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="hero-category"
                className="mb-1.5 block text-xs font-semibold text-[#35463F]"
              >
                Tipo de imóvel
              </label>
              <select
                id="hero-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as PropertyCategory | 'Todos')
                }
                className="h-11 w-full rounded-lg border border-[#E2DDD0] bg-white px-3 text-sm font-medium text-[#14221D] focus:border-[#112A22] focus:outline-none"
              >
                <option value="Todos">Todos os tipos</option>
                <option value="Casas">Casas</option>
                <option value="Apartamentos">Apartamentos</option>
                <option value="Terrenos">Terrenos</option>
                <option value="Imóveis comerciais">Imóveis comerciais</option>
              </select>
            </div>

            <div className="lg:col-span-4">
              <label
                htmlFor="hero-region"
                className="mb-1.5 block text-xs font-semibold text-[#35463F]"
              >
                Cidade ou região
              </label>
              <select
                id="hero-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#E2DDD0] bg-white px-3 text-sm font-medium text-[#14221D] focus:border-[#112A22] focus:outline-none"
              >
                {REGION_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#112A22] px-5 text-sm font-semibold text-[#F9F7F2] transition-colors duration-150 hover:bg-[#1A3A2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112A22]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Buscar imóveis</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
