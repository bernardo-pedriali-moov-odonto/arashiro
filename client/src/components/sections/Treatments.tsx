import { FadeIn } from "@/components/FadeIn";
import dentisticaImage from "@assets/specialties/dentistica-estetica.jpg";
import reabilitacaoImage from "@assets/specialties/reabilitacao-oral.jpg";
import implantodontiaImage from "@assets/specialties/implantodontia.jpg";
import endodontiaImage from "@assets/specialties/endodontia.jpg";
import periodontiaImage from "@assets/specialties/periodontia.jpg";
import ortodontiaImage from "@assets/specialties/ortodontia.jpg";

const treatments = [
  {
    title: "Dentística Estética",
    description: "Planejamos estética e função para um sorriso natural, saudável e alinhado à sua identidade.",
    items: ["Clareamento dental", "Restaurações estéticas", "Facetas diretas e indiretas", "Lentes de contato dental", "Reconstruções minimamente invasivas"],
    image: dentisticaImage,
  },
  {
    title: "Reabilitação Oral",
    description: "Recupere conforto, segurança e qualidade de vida com um planejamento completo.",
    items: ["Coroas unitárias", "Próteses sobre implantes", "Próteses fixas e removíveis", "Reabilitações parciais e totais", "Planejamento funcional e estético"],
    image: reabilitacaoImage,
  },
  {
    title: "Implantodontia",
    description: "Precisão digital e técnica para devolver estabilidade e naturalidade ao sorriso.",
    items: ["Implantes dentários", "Cirurgia guiada", "Enxertos ósseos e gengivais", "Reabilitação sobre implantes", "Planejamento digital do caso"],
    image: implantodontiaImage,
    featured: true,
  },
  {
    title: "Endodontia",
    description: "Cuidado preciso para preservar a saúde e a estrutura dos seus dentes.",
    items: ["Tratamento de canal", "Retratamento endodôntico"],
    image: endodontiaImage,
  },
  {
    title: "Periodontia",
    description: "Prevenção e tratamento para manter gengivas saudáveis e um sorriso duradouro.",
    items: ["Gengivite e periodontite", "Cirurgias periodontais", "Enxertos gengivais", "Aumento de coroa clínica", "Manutenção periodontal"],
    image: periodontiaImage,
  },
  {
    title: "Ortodontia",
    description: "Movimente seu sorriso com discrição, planejamento e acompanhamento próximo.",
    items: ["Alinhadores invisíveis (Invisalign)", "Ortodontia para crianças, adolescentes e adultos"],
    image: ortodontiaImage,
  },
];

export function Treatments() {
  return (
    <section id="treatments" data-nav-theme="light" className="py-28 md:py-36 bg-[#F1EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="editorial-label mb-4 block">
              NOSSOS TRATAMENTOS
            </span>
             <h2 className="section-title text-[#1D1D1F] mb-6">
               Especialidades para uma jornada completa.
            </h2>
             <p className="text-[#706E69] font-sans text-lg">
              Tecnologia e cuidado humanizado em cada procedimento.
            </p>
             <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#837773]">
               Deslize para explorar
             </p>
          </FadeIn>
        </div>

        <div className="relative -mr-4 overflow-hidden sm:-mr-6 lg:-mr-8">
          <div className="specialty-rail flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pr-10">
          {treatments.map((t, i) => (
            <FadeIn key={t.title} delay={i * 0.08} direction="up" className="h-full shrink-0 snap-start">
              <article
                tabIndex={0}
                className={`group relative h-full min-h-[540px] w-[82vw] max-w-[410px] overflow-hidden rounded-[30px] bg-[#1D1D1F] shadow-[0_8px_30px_rgba(29,29,31,0.16)] outline-none transition duration-500 focus-visible:ring-2 focus-visible:ring-[#AEA3A0] hover:z-10 hover:scale-[1.025] hover:shadow-[0_22px_48px_rgba(29,29,31,0.24)] sm:w-[360px] lg:w-[410px] ${t.featured ? "lg:-translate-y-3" : ""}`}
              >
                <img
                  src={t.image}
                  alt={`Imagem representando ${t.title}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out md:group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111112] via-[#111112]/45 to-[#111112]/5"></div>
                <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-7">
                  <div className="mb-auto flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-white/70">
                    <span>0{i + 1}</span>
                    <span>Especialidade</span>
                  </div>
                  <div>
                    <h3 className="mb-3 text-2xl font-medium tracking-[-0.04em] text-white">{t.title}</h3>
                    <p className="max-w-sm text-sm leading-relaxed text-white/75">{t.description}</p>
                    <div className="mt-4 max-h-40 overflow-hidden transition-all duration-500 md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-focus:max-h-40 md:group-focus:opacity-100">
                      <ul className="space-y-1.5 border-t border-white/20 pt-4 text-xs leading-relaxed text-white/70">
                        {t.items.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="text-[#D7C4BE]">+</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <span className="mt-5 block text-xl text-[#D7C4BE] transition-transform duration-300 md:group-hover:translate-x-1">↗</span>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F1EFEA] to-transparent md:w-24" />
        </div>

        <FadeIn delay={0.45} direction="up">
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[26px] bg-[#AEA3A0] p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h3 className="mb-2 text-2xl font-medium text-white">Não sabe por onde começar?</h3>
              <p className="text-sm text-white/75">Agende uma avaliação e converse com nossa equipe.</p>
            </div>
            <a
              href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o."
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-white px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F] hover:text-white"
            >
              Falar com a equipe →
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
