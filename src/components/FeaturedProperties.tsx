import { BedDouble, Bath, CarFront, Maximize2, ArrowUpRight } from 'lucide-react';
import {
  PropertyCategory,
  PropertyListing,
  TransactionPurpose,
} from '../data/properties';
import { ArchitecturalPlotSvg, SafeImage } from './ArchitecturalPlotSvg';

interface FeaturedPropertiesProps {
  properties: PropertyListing[];
  selectedCategory: PropertyCategory | 'Todos';
  selectedPurpose: TransactionPurpose | 'Todos';
  selectedRegion: string;
  onCategoryChange: (category: PropertyCategory | 'Todos') => void;
  onPurposeChange: (purpose: TransactionPurpose | 'Todos') => void;
  onResetFilters: () => void;
  onInspectProperty: (property: PropertyListing) => void;
}

const CATEGORIES: Array<PropertyCategory | 'Todos'> = [
  'Todos',
  'Casas',
  'Apartamentos',
  'Terrenos',
  'Imóveis comerciais',
];

const PURPOSES: Array<TransactionPurpose | 'Todos'> = [
  'Todos',
  'Comprar',
  'Alugar',
];

export function FeaturedProperties({
  properties,
  selectedCategory,
  selectedPurpose,
  selectedRegion,
  onCategoryChange,
  onPurposeChange,
  onResetFilters,
  onInspectProperty,
}: FeaturedPropertiesProps) {
  const hasActiveFilters =
    selectedCategory !== 'Todos' ||
    selectedPurpose !== 'Todos' ||
    selectedRegion !== 'Todas as regiões';

  return (
    <section id="imoveis" className="bg-[#F9F7F2] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2DDD0] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#9B7B42] uppercase">
              Seleção demonstrativa
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-semibold text-balance text-[#112A22]">
              Imóveis em destaque
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4C5D56] sm:text-base">
              Todos os imóveis, endereços e valores apresentados abaixo são
              fictícios e têm finalidade exclusivamente ilustrativa.
            </p>
          </div>

          {/* Filtro de finalidade */}
          <div
            role="group"
            aria-label="Filtrar por finalidade"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-lg bg-[#EFECE4] p-1"
          >
            {PURPOSES.map((purpose) => {
              const active = selectedPurpose === purpose;
              return (
                <button
                  key={purpose}
                  type="button"
                  onClick={() => onPurposeChange(purpose)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#112A22] text-[#F9F7F2]'
                      : 'text-[#4C5D56] hover:text-[#112A22]'
                  }`}
                >
                  {purpose === 'Todos' ? 'Todas as finalidades' : purpose}
                </button>
              );
            })}
          </div>
        </div>

        {/* Barra de categorias */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filtrar por tipo de imóvel"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'border-[#112A22] bg-[#112A22] text-[#F9F7F2]'
                      : 'border-[#E2DDD0] bg-white text-[#35463F] hover:border-[#112A22]/40 hover:text-[#112A22]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#4C5D56]">
            {selectedRegion !== 'Todas as regiões' && (
              <span>Região: {selectedRegion}</span>
            )}
            <span className="tabular-nums font-medium">
              {properties.length}{' '}
              {properties.length === 1 ? 'imóvel exibido' : 'imóveis exibidos'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="cursor-pointer font-semibold text-[#112A22] underline underline-offset-4 hover:text-[#9B7B42]"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Grade de Imóveis */}
        {properties.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E2DDD0] bg-white p-10 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#112A22]">
              Nenhum imóvel encontrado com os filtros atuais
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4C5D56]">
              Ajuste o tipo de imóvel, finalidade ou região selecionada para
              visualizar outras oportunidades ilustrativas do portfólio.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-6 cursor-pointer rounded-lg bg-[#112A22] px-5 py-2.5 text-sm font-semibold text-[#F9F7F2] transition-colors hover:bg-[#1A3A2F]"
            >
              Exibir todos os imóveis
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <article
                key={property.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#E2DDD0] bg-white transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE4]">
                  {property.visualType === 'topographic' ? (
                    <ArchitecturalPlotSvg className="transition-transform duration-300 group-hover:scale-[1.02]" />
                  ) : (
                    <SafeImage
                      src={property.imageUrl}
                      alt={`${property.title} — ${property.categorySingular} em ${property.neighborhood}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={property.title}
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {/* Metadados em texto limpo sem cápsulas */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#61726B]">
                    <span className="text-[#9B7B42]">{property.purpose}</span>
                    <span aria-hidden="true">·</span>
                    <span>{property.categorySingular}</span>
                    <span aria-hidden="true">·</span>
                    <span>Demonstrativo</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl leading-snug font-semibold text-[#112A22]">
                    {property.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4C5D56]">
                    {property.neighborhood} · {property.city}
                  </p>

                  {/* Ficha técnica concisa */}
                  <div className="mt-5 grid grid-cols-2 gap-y-2.5 border-t border-b border-[#EFECE4] py-4 text-xs font-medium text-[#35463F] sm:grid-cols-4">
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                      <span className="tabular-nums">
                        {property.bedrooms > 0
                          ? `${property.bedrooms} dorm.`
                          : '— dorm.'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                      <span className="tabular-nums">
                        {property.bathrooms > 0
                          ? `${property.bathrooms} banh.`
                          : '— banh.'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CarFront className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                      <span className="tabular-nums">
                        {property.parkingSpaces > 0
                          ? `${property.parkingSpaces} vagas`
                          : '— vagas'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                      <span className="tabular-nums">{property.areaSqm} m²</span>
                    </div>
                  </div>

                  {/* Preço ilustrativo e CTA */}
                  <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                    <div>
                      <span className="block text-[11px] font-medium text-[#61726B]">
                        Valor ilustrativo
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="tabular-nums text-lg font-bold text-[#112A22]">
                          {property.priceFormatted}
                        </span>
                        {property.pricePeriod && (
                          <span className="text-xs text-[#4C5D56]">
                            {property.pricePeriod}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProperty(property)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#112A22] px-4 py-2 text-xs font-semibold text-[#112A22] transition-colors duration-150 hover:bg-[#112A22] hover:text-[#F9F7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112A22]"
                    >
                      <span>Ver imóvel</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
