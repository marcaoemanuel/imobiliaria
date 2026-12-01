import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/properties';
import { SafeImage } from './ArchitecturalPlotSvg';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="galeria" className="bg-[#EFECE4]/55 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#9B7B42] uppercase">
              Curadoria arquitetônica
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-semibold text-balance text-[#112A22]">
              Galeria de imóveis e ambientes
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#4C5D56]">
            Clique em qualquer fotografia para ampliar os detalhes de cada
            ambiente ilustrativo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E2DDD0] bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112A22]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#112A22]">
                <SafeImage
                  src={item.imageUrl}
                  alt={`${item.title} — ${item.category}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  fallbackTitle={item.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1B16]/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                />
                <div className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F9F7F2]/90 text-[#112A22] shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="absolute right-14 bottom-3 left-4 text-left">
                  <span className="block text-[11px] font-semibold tracking-wide text-[#C9A96E]">
                    {item.category}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-semibold text-[#F9F7F2]">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal para ampliação */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1B16]/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#EFECE4]/20 bg-[#112A22] text-[#F9F7F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Fechar ampliação"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0B1B16]/80 text-[#F9F7F2] transition-colors hover:bg-[#0B1B16]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#0B1B16]">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="h-full w-full object-cover"
                fallbackTitle={activeItem.title}
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length,
                  )
                }
                aria-label="Imagem anterior"
                className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0B1B16]/75 text-[#F9F7F2] transition-colors hover:bg-[#0B1B16]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Próxima imagem"
                className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0B1B16]/75 text-[#F9F7F2] transition-colors hover:bg-[#0B1B16]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#C9A96E]">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.locationLabel}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#F9F7F2]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[#EFECE4]/85">
                  {activeItem.description}
                </p>
              </div>
              <span className="shrink-0 tabular-nums text-xs font-medium text-[#EFECE4]/70">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
