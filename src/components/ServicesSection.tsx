import { KeyRound, Building2, FileCheck2, Compass } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/properties';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const props = { className: 'h-5 w-5 text-[#9B7B42]', strokeWidth: 1.75 };
  switch (name) {
    case 'key':
      return <KeyRound {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'file-check':
      return <FileCheck2 {...props} />;
    case 'compass':
      return <Compass {...props} />;
  }
}

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-[#F9F7F2] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] text-[#9B7B42] uppercase">
            Soluções completas
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-semibold text-balance text-[#112A22]">
            Nossos serviços
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4C5D56]">
            Atuação estruturada para proprietários, compradores, locatários e
            investidores que buscam clareza e rigor em cada negociação.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className="flex flex-col rounded-xl border border-[#E2DDD0] bg-white p-7 transition-colors duration-200 hover:border-[#C9A96E]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFECE4]">
                  <ServiceIcon name={service.iconName} />
                </div>
                <span className="tabular-nums font-display text-xl font-semibold text-[#9B7B42]">
                  {service.number}.
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-[#112A22]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4C5D56]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
