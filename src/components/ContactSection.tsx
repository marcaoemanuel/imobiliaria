import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { AGENCY_INFO } from '../data/properties';

interface ContactSectionProps {
  preselectedInterest?: string;
  preselectedMessage?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({
  preselectedInterest,
  preselectedMessage,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Comprar imóvel');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappNoticeVisible, setWhatsappNoticeVisible] = useState(false);

  useEffect(() => {
    if (preselectedInterest) {
      setInterest(preselectedInterest);
    }
  }, [preselectedInterest]);

  useEffect(() => {
    if (preselectedMessage) {
      setMessage(preselectedMessage);
      setSubmitted(false);
    }
  }, [preselectedMessage]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }
    if (phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Informe um telefone com DDD para retorno.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Escreva brevemente como podemos ajudar.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setInterest('Comprar imóvel');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contato" className="bg-[#F9F7F2] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna de informações e WhatsApp */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#9B7B42] uppercase">
              Atendimento consultivo
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-semibold text-balance text-[#112A22]">
              Vamos encontrar seu próximo imóvel?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4C5D56]">
              Fale com nossa equipe para agendar uma conversa, tirar dúvidas
              sobre opções do portfólio ou solicitar uma avaliação ilustrativa.
            </p>

            {/* Botão WhatsApp demonstrativo */}
            <div className="mt-7">
              <button
                type="button"
                onClick={() => setWhatsappNoticeVisible((prev) => !prev)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#112A22] px-6 py-3.5 text-sm font-semibold text-[#F9F7F2] transition-colors hover:bg-[#1A3A2F] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#C9A96E]" aria-hidden="true" />
                <span>Atendimento via WhatsApp</span>
              </button>

              {whatsappNoticeVisible && (
                <div className="mt-3 rounded-lg border border-[#C9A96E]/50 bg-white p-4 text-xs leading-relaxed text-[#35463F]">
                  <p className="font-semibold text-[#112A22]">
                    Canal ilustrativo de WhatsApp ({AGENCY_INFO.whatsappDisplay})
                  </p>
                  <p className="mt-1">
                    Este é um link demonstrativo editável. Em produção, este
                    botão direciona para o WhatsApp oficial configurado pela
                    imobiliária.
                  </p>
                </div>
              )}
            </div>

            {/* Dados editáveis de contato */}
            <div className="mt-9 space-y-5 border-t border-[#E2DDD0] pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9B7B42]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#61726B]">
                    Telefone (ilustrativo)
                  </span>
                  <span className="tabular-nums font-medium text-[#112A22]">
                    {AGENCY_INFO.phoneDisplay}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9B7B42]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#61726B]">
                    E-mail (placeholder editável)
                  </span>
                  <span className="font-medium text-[#112A22]">
                    {AGENCY_INFO.email}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9B7B42]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#61726B]">
                    Endereço da agência ({AGENCY_INFO.addressNote})
                  </span>
                  <span className="font-medium text-[#112A22]">
                    {AGENCY_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9B7B42]" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#61726B]">
                    Horário de atendimento
                  </span>
                  <span className="font-medium text-[#112A22]">
                    {AGENCY_INFO.openingHours}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário de contato validado */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2DDD0] bg-white p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="mx-auto h-12 w-12 text-[#112A22]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[#112A22]">
                    Mensagem registrada para demonstração
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#4C5D56]">
                    Obrigado, <strong>{name}</strong>. Sua solicitação sobre{' '}
                    <strong>{interest.toLowerCase()}</strong> foi simulada com
                    sucesso neste ambiente demonstrativo.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-7 cursor-pointer rounded-lg bg-[#112A22] px-6 py-2.5 text-sm font-semibold text-[#F9F7F2] transition-colors hover:bg-[#1A3A2F]"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#112A22]">
                      Envie sua solicitação
                    </h3>
                    <p className="mt-1 text-xs text-[#61726B]">
                      Formulário demonstrativo com validação de campos.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-[#35463F]"
                      >
                        Nome completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Mariana Albuquerque"
                        className="h-11 w-full rounded-lg border border-[#E2DDD0] bg-[#F9F7F2]/50 px-3.5 text-sm text-[#14221D] placeholder:text-[#8B9792] focus:border-[#112A22] focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#9F2D2D]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-[#35463F]"
                      >
                        E-mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@exemplo.com.br"
                        className="h-11 w-full rounded-lg border border-[#E2DDD0] bg-[#F9F7F2]/50 px-3.5 text-sm text-[#14221D] placeholder:text-[#8B9792] focus:border-[#112A22] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#9F2D2D]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-semibold text-[#35463F]"
                      >
                        Telefone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(11) 90000-0000"
                        className="h-11 w-full rounded-lg border border-[#E2DDD0] bg-[#F9F7F2]/50 px-3.5 text-sm text-[#14221D] placeholder:text-[#8B9792] focus:border-[#112A22] focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#9F2D2D]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-interest"
                        className="mb-1.5 block text-xs font-semibold text-[#35463F]"
                      >
                        Tenho interesse em
                      </label>
                      <select
                        id="contact-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="h-11 w-full rounded-lg border border-[#E2DDD0] bg-[#F9F7F2]/50 px-3.5 text-sm text-[#14221D] focus:border-[#112A22] focus:bg-white focus:outline-none"
                      >
                        <option value="Comprar imóvel">Comprar imóvel</option>
                        <option value="Alugar imóvel">Alugar imóvel</option>
                        <option value="Vender propriedade">
                          Vender propriedade
                        </option>
                        <option value="Consultoria imobiliária">
                          Consultoria imobiliária
                        </option>
                        <option value="Agendar visita ilustrativa">
                          Agendar visita ilustrativa
                        </option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-semibold text-[#35463F]"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Conte-nos sobre a região, tipologia ou finalidade desejada..."
                        className="w-full rounded-lg border border-[#E2DDD0] bg-[#F9F7F2]/50 p-3.5 text-sm text-[#14221D] placeholder:text-[#8B9792] focus:border-[#112A22] focus:bg-white focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-[#9F2D2D]">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full cursor-pointer rounded-lg bg-[#112A22] px-6 py-3.5 text-sm font-semibold text-[#F9F7F2] transition-colors hover:bg-[#1A3A2F] sm:w-auto"
                    >
                      Fale com nossa equipe
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
