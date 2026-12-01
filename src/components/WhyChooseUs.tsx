import { DIFFERENTIALS } from '../data/properties';

export function WhyChooseUs() {
  return (
    <section className="bg-[#112A22] py-20 text-[#F9F7F2] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#EFECE4]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#C9A96E] uppercase">
              Diferenciais de atendimento
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-semibold text-balance text-[#F9F7F2]">
              Por que escolher a Casa Nobre
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#EFECE4]/80">
            Processos bem definidos, comunicação direta e atenção genuína aos
            detalhes que garantem segurança em decisões patrimoniais.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item) => (
            <div
              key={item.number}
              className="group rounded-xl border border-[#EFECE4]/15 bg-[#16352B]/70 p-7 transition-transform duration-200 hover:-translate-y-1 hover:border-[#C9A96E]/60"
            >
              <span className="tabular-nums font-display text-2xl font-semibold text-[#C9A96E]">
                {item.number}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-[#F9F7F2]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EFECE4]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
