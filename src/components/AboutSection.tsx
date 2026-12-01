import { ArrowRight } from 'lucide-react';
import { AGENCY_INFO } from '../data/properties';
import { SafeImage } from './ArchitecturalPlotSvg';

interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section id="sobre-nos" className="border-t border-[#E2DDD0] bg-[#EFECE4]/60 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Fotografia institucional da imobiliária */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[#E2DDD0] bg-[#112A22]">
              <SafeImage
                src={AGENCY_INFO.officeImage}
                alt="Sala de atendimento da Casa Nobre Imóveis com mesa em carvalho, parede em mármore verde e iluminação natural"
                className="h-full w-full object-cover"
                fallbackTitle="Ambiente de consultoria Casa Nobre"
              />
            </div>
          </div>

          {/* Apresentação institucional */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#9B7B42] uppercase">
              Sobre nós
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.3vw,2.75rem)] leading-[1.12] font-semibold text-balance text-[#112A22]">
              Mais do que encontrar imóveis, ajudamos você a encontrar
              possibilidades.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#35463F]">
              <p>
                A <strong>Casa Nobre Imóveis</strong> atua como uma boutique
                imobiliária fictícia criada para demonstrar um padrão elevado de
                consultoria, curadoria arquitetônica e relacionamento próximo em
                cada etapa da jornada.
              </p>
              <p>
                Unimos profundo conhecimento de mercado, atendimento
                profissional e total transparência para orientar famílias,
                executivos e investidores na escolha segura de propriedades que
                fazem sentido para o seu momento de vida.
              </p>
            </div>

            {/* Pilares institucionais alinhados em grade limpa */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D8D1C0] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#112A22]">
                  Conhecimento e curadoria
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4C5D56]">
                  Leitura realista de bairros, liquidez, potencial construtivo e
                  qualidade arquitetônica de cada imóvel.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#112A22]">
                  Suporte do início ao fim
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4C5D56]">
                  Acompanhamento dedicado nas visitas, análise documental,
                  negociação equilibrada e pós-venda atencioso.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8D1C0] pt-6">
              <p className="text-xs text-[#61726B]">
                {AGENCY_INFO.creciPlaceholder}
              </p>
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#112A22] transition-colors hover:text-[#9B7B42]"
              >
                <span>Conversar com a equipe</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
