import { ArrowUpRight, ClipboardCheck, MessageSquareHeart, Stethoscope } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

export function Specialist() {
  const items = [
    {
      icon: Stethoscope,
      n: "01",
      title: "Cada doutor, sua especialidade",
      text: "Profissionais dedicados a cada área para que o cuidado seja conduzido por quem entende daquele tratamento.",
    },
    {
      icon: ClipboardCheck,
      n: "02",
      title: "Um plano que conversa",
      text: "As especialidades se integram para organizar as etapas do seu cuidado sem fazer você rodar a cidade.",
    },
    {
      icon: MessageSquareHeart,
      n: "03",
      title: "Você no centro das decisões",
      text: "Escuta, explicação clara e respeito ao seu tempo em cada conversa sobre o tratamento.",
    },
  ];

  return (
    <section id="specialist" className="border-y border-[#E3DDD3] bg-[#F1ECE4] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <FadeIn>
            <span className="editorial-label">ODONTOLOGIA INTEGRADA</span>
            <h2 className="section-title mt-5 max-w-lg text-[#142738]">
              Cada doutor na sua especialidade.{" "}
              <span className="display-serif italic text-[#A68650]">Todos juntos por você.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#6B655E]">
              Em vez de um único profissional fazer tudo ou de você procurar clínicas diferentes, a Arashiro reúne especialistas dedicados sob o mesmo teto.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex border-b border-[#BFA06A] pb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#1F3A52]"
            >
              Conheça a equipe integrada <span className="ml-3">→</span>
            </a>
          </FadeIn>

          <div className="grid gap-0 border-t border-[#1F3A52]/15 sm:grid-cols-3 sm:border-l">
            {items.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.n} delay={i * 0.08}>
                  <article
                    className={`min-h-full border-b border-[#1F3A52]/15 p-6 md:p-7 ${i ? "sm:border-l" : ""}`}
                  >
                    <p className="font-sans text-2xl font-light italic tracking-[.06em] text-[#BFA06A]">{item.n}</p>
                    <Icon className="mt-7 text-[#1F3A52]" size={23} strokeWidth={1.4} />
                    <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-[#142738]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs leading-6 text-[#6B655E]">{item.text}</p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>

        <div className="mt-16 border-t border-[#1F3A52]/15 pt-16 md:mt-20 md:pt-20">
          <FadeIn className="max-w-2xl">
            <span className="editorial-label">CORPO CLÍNICO</span>
            <h3 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-.03em] text-[#142738] md:text-5xl">
              Especialistas à frente do <span className="italic text-[#A68650]">seu cuidado.</span>
            </h3>
          </FadeIn>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {siteConfig.specialists.map((doctor, i) => (
              <FadeIn key={doctor.name} delay={i * 0.1}>
                <article className="grid h-full border border-[#E3DDD3] border-t-2 border-t-[#BFA06A] bg-[#FAF8F5] shadow-[0_14px_36px_rgba(20,39,56,.05)] sm:grid-cols-[210px_1fr]">
                  {doctor.photo && (
                    <div className="p-3 sm:pr-0">
                      <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden bg-[#E7E2D8] sm:h-full sm:max-w-none sm:aspect-auto sm:min-h-[240px]">
                        <img
                          src={doctor.photo}
                          alt={doctor.photoAlt ?? doctor.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  )}
                  <div className="flex flex-col justify-center p-5 sm:p-6">
                    <span className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#8A7046]">
                      {doctor.specialty}
                    </span>
                    <h4 className="mt-2 font-display text-[26px] font-semibold leading-tight text-[#142738] md:text-[28px]">
                      {doctor.name}
                    </h4>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {doctor.cro && (
                        <span className="border border-[#BFA06A]/50 bg-[#F1ECE4] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.14em] text-[#1F3A52]">
                          {doctor.cro}
                        </span>
                      )}
                      {doctor.role && (
                        <span className="border border-[#1F3A52]/20 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#1F3A52]">
                          {doctor.role}
                        </span>
                      )}
                    </div>
                    <p className="mt-3.5 text-xs leading-6 text-[#6B655E]">{doctor.bio}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.18} className="mt-8">
            <div className="flex flex-col items-start justify-between gap-4 border border-[#1F3A52]/15 bg-[#142738] p-6 text-[#FAF8F5] sm:flex-row sm:items-center md:px-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#D9C493]">
                  ATENDIMENTO INTEGRADO
                </p>
                <p className="mt-1.5 text-sm leading-6 text-white/80">
                  Agende sua avaliação com a equipe da Arashiro Odontologia Integrada.
                </p>
              </div>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F7E8C6] px-5 py-3 text-[10px] font-semibold uppercase tracking-[.13em] text-[#142738] transition hover:bg-[#FAF8F5]"
              >
                Agendar Avaliação <ArrowUpRight size={14} />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
