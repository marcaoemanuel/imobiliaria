import { useEffect } from 'react';
import { BedDouble, Bath, CarFront, Maximize2, X, Check } from 'lucide-react';
import { PropertyListing } from '../data/properties';
import { ArchitecturalPlotSvg, SafeImage } from './ArchitecturalPlotSvg';

interface PropertyModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onInquire: (property: PropertyListing) => void;
}

export function PropertyModal({
  property,
  onClose,
  onInquire,
}: PropertyModalProps) {
  useEffect(() => {
    if (!property) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [property, onClose]);

  if (!property) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B16]/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2DDD0] bg-[#F9F7F2] text-[#14221D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do imóvel"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F9F7F2]/95 text-[#112A22] shadow-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#112A22]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/10] w-full overflow-hidden bg-[#112A22]">
          {property.visualType === 'topographic' ? (
            <ArchitecturalPlotSvg />
          ) : (
            <SafeImage
              src={property.imageUrl}
              alt={`${property.title} — vista principal ilustrativa`}
              className="h-full w-full object-cover"
              fallbackTitle={property.title}
            />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#61726B]">
            <span className="font-semibold text-[#9B7B42]">{property.purpose}</span>
            <span aria-hidden="true">·</span>
            <span>{property.categorySingular}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{property.codePlaceholder}</span>
            <span aria-hidden="true">·</span>
            <span>Anúncio ilustrativo</span>
          </div>

          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3
                id="property-modal-title"
                className="font-display text-3xl font-semibold text-[#112A22]"
              >
                {property.title}
              </h3>
              <p className="mt-1 text-sm text-[#4C5D56]">
                {property.neighborhood} · {property.city}
              </p>
            </div>

            <div className="sm:text-right">
              <span className="block text-xs font-medium text-[#61726B]">
                Valor ilustrativo de demonstração
              </span>
              <div className="flex items-baseline gap-1 sm:justify-end">
                <span className="tabular-nums text-2xl font-bold text-[#112A22]">
                  {property.priceFormatted}
                </span>
                {property.pricePeriod && (
                  <span className="text-sm text-[#4C5D56]">
                    {property.pricePeriod}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#E2DDD0] bg-white p-4 sm:grid-cols-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#61726B]">
                <BedDouble className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                <span>Dormitórios</span>
              </div>
              <p className="mt-1 tabular-nums text-base font-semibold text-[#112A22]">
                {property.bedrooms > 0 ? property.bedrooms : 'Não aplicável'}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#61726B]">
                <Bath className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                <span>Banheiros</span>
              </div>
              <p className="mt-1 tabular-nums text-base font-semibold text-[#112A22]">
                {property.bathrooms > 0 ? property.bathrooms : 'Não aplicável'}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#61726B]">
                <CarFront className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                <span>Vagas</span>
              </div>
              <p className="mt-1 tabular-nums text-base font-semibold text-[#112A22]">
                {property.parkingSpaces > 0 ? property.parkingSpaces : 'Não aplicável'}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-[#61726B]">
                <Maximize2 className="h-4 w-4 text-[#9B7B42]" aria-hidden="true" />
                <span>Área total</span>
              </div>
              <p className="mt-1 tabular-nums text-base font-semibold text-[#112A22]">
                {property.areaSqm} m²
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-[#112A22]">
              Sobre esta unidade ilustrativa
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#4C5D56]">
              {property.summary}
            </p>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold text-[#112A22]">
              Principais características
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {property.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#35463F]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9B7B42]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-lg border border-[#E2DDD0] bg-[#EFECE4]/70 px-4 py-3 text-xs leading-relaxed text-[#4C5D56]">
            Aviso de demonstração: este imóvel, suas especificações e o preço
            informado são fictícios, apresentados apenas como exemplo comercial.
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#E2DDD0] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[#E2DDD0] bg-white px-5 py-2.5 text-sm font-medium text-[#35463F] transition-colors hover:bg-[#EFECE4]"
            >
              Voltar ao catálogo
            </button>
            <button
              type="button"
              onClick={() => onInquire(property)}
              className="cursor-pointer rounded-lg bg-[#112A22] px-6 py-2.5 text-sm font-semibold text-[#F9F7F2] transition-colors hover:bg-[#1A3A2F]"
            >
              Tenho interesse neste imóvel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
