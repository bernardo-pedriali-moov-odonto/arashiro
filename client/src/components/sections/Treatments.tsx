import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/FadeIn";
import dentisticaImage from "@assets/specialties/dentistica-estetica.jpg";
import reabilitacaoImage from "@assets/specialties/reabilitacao-oral.jpg";
import implantodontiaImage from "@assets/specialties/implantodontia.jpg";
import ortodontiaImage from "@assets/specialties/ortodontia.jpg";

const treatments = [
  {
    title: "Cirurgia Estética Orofacial",
    professional: "Dra. Ana Paula Chornobay Pereira",
    description: "Cirurgias e procedimentos para harmonizar função, proporção e bem-estar com planejamento individualizado.",
    items: ["Cirurgia estética orofacial", "Cirurgias plásticas otorrinolaringológicas", "Cirurgia facial", "Medicina estética", "Avaliação interdisciplinar"],
    image: dentisticaImage,
  },
  {
    title: "Próteses Dentárias",
    professional: "Prof. Dr. Luiz Felipe Pereira",
    description: "Recupere conforto, segurança e qualidade de vida com reabilitações funcionais e estéticas.",
    items: ["Coroas unitárias", "Próteses fixas e removíveis", "Próteses sobre implantes", "Reabilitações parciais e totais", "Planejamento funcional e estético"],
    image: reabilitacaoImage,
  },
  {
    title: "Implantes Dentários",
    professional: "Prof. Dr. Luiz Felipe Pereira",
    description: "Precisão digital e técnica para devolver estabilidade e naturalidade ao sorriso.",
    items: ["Implantes dentários", "Cirurgia guiada", "Enxertos ósseos e gengivais", "Reabilitação sobre implantes", "Planejamento digital do caso"],
    image: implantodontiaImage,
    featured: true,
  },
  {
    title: "Odontopediatria",
    professional: "Dra. Giovanna Rodacki",
    description: "Um cuidado próximo e acolhedor para acompanhar a saúde bucal desde os primeiros anos.",
    items: ["Atendimento infantil", "Prevenção e acompanhamento", "Educação em saúde bucal", "Adaptação ao consultório", "Cuidado humanizado"],
    image: ortodontiaImage,
  },
];

export function Treatments() {
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackDistance, setTrackDistance] = useState(0);
  const [trackOffset, setTrackOffset] = useState(0);
  const [trailingSpace, setTrailingSpace] = useState(0);

  useEffect(() => {
    const measureTrack = () => {
      if (!railViewportRef.current || !trackRef.current) return;
      const firstCard = trackRef.current.firstElementChild as HTMLElement | null;
      if (!firstCard) return;

      const trackStyles = window.getComputedStyle(trackRef.current);
      const gap = parseFloat(trackStyles.columnGap || trackStyles.gap) || 0;
      const leftPadding = parseFloat(trackStyles.paddingLeft) || 0;
      const cardWidth = firstCard.getBoundingClientRect().width;
      const viewportWidth = railViewportRef.current.clientWidth;

      setTrailingSpace(Math.max(0, viewportWidth - leftPadding - cardWidth));
      setTrackDistance(Math.max(0, (treatments.length - 1) * (cardWidth + gap)));
    };

    measureTrack();
    window.addEventListener("resize", measureTrack);
    return () => window.removeEventListener("resize", measureTrack);
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateTrack = () => {
      if (!stageRef.current) return;
      const scrollRange = Math.max(stageRef.current.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-stageRef.current.getBoundingClientRect().top / scrollRange, 0), 1);
      setTrackOffset(-trackDistance * progress);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateTrack);
    };

    updateTrack();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [trackDistance]);

  return (
    <section id="treatments" data-nav-theme="light" className="relative z-10 bg-white">
      <div ref={stageRef} style={{ height: `calc(100vh + ${trackDistance}px)` }} className="relative">
        <div ref={viewportRef} className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden bg-white py-8 md:py-10">
          <div className="mx-auto mb-5 w-full max-w-3xl px-4 text-center sm:px-6 md:mb-6 lg:px-8">
            <FadeIn>
              <span className="editorial-label mb-4 block">NOSSOS TRATAMENTOS</span>
              <h2 className="section-title mb-5 text-[#07285A]">Especialidades para uma jornada completa.</h2>
              <p className="font-sans text-base text-[#07285A]/75 md:text-lg">
                Role a página para conhecer cada especialidade.
              </p>
            </FadeIn>
          </div>

          <div ref={railViewportRef} className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden" aria-label="Galeria de especialidades">
            <div
              ref={trackRef}
              style={{
                transform: `translate3d(${trackOffset}px, 0, 0)`,
                paddingLeft: "max(1rem, calc((100vw - 1180px) / 2 + 1rem))",
              }}
              className="flex w-max gap-5 will-change-transform sm:gap-6"
            >
          {treatments.map((t, i) => (
            <FadeIn key={t.title} delay={i * 0.08} direction="up" className="shrink-0">
              <article
                tabIndex={0}
                    className={`group relative w-[84vw] max-w-none shrink-0 overflow-hidden rounded-[24px] border border-[#07285A]/10 bg-white shadow-[0_8px_30px_rgba(7,40,90,0.12)] outline-none transition duration-500 focus-visible:ring-2 focus-visible:ring-[#F9D27A] hover:z-10 hover:scale-[1.01] hover:shadow-[0_22px_48px_rgba(7,40,90,0.2)] sm:w-[68vw] lg:w-[760px] ${t.featured ? "lg:-translate-y-2" : ""}`}
              >
                <div style={{ height: "clamp(180px, 32vh, 260px)" }} className="relative overflow-hidden bg-white">
                  <img
                    src={t.image}
                    alt={`Imagem representando ${t.title}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition duration-700 ease-out md:group-hover:scale-110"
                  />
                  <div className="absolute left-6 right-6 top-6 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-white drop-shadow-[0_1px_2px_rgba(7,40,90,0.5)]">
                    <span>0{i + 1}</span>
                    <span>Especialidade</span>
                  </div>
                </div>
                <div className="grid gap-4 p-5 md:min-h-[178px] md:grid-cols-[0.9fr_1.1fr] md:gap-6 md:p-6">
                  <div>
                     <h3 className="mb-2 text-xl font-medium tracking-[-0.04em] text-[#07285A] md:text-2xl">{t.title}</h3>
                     <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[0.13em] text-[#07285A]/55">{t.professional}</span>
                    <p className="max-w-sm text-xs leading-relaxed text-[#07285A]/75 md:text-sm">{t.description}</p>
                  </div>
                  <div className="border-t border-[#07285A]/10 pt-3 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <ul className="space-y-1 text-[11px] leading-relaxed text-[#07285A]/75 md:text-xs">
                      {t.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-[#F9D27A]">+</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
              <div aria-hidden="true" style={{ width: trailingSpace }} className="shrink-0" />
          </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 bg-gradient-to-l from-white via-white/80 to-transparent md:w-40" />
        </div>
      </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 md:pt-10 lg:px-8">
        <FadeIn direction="up">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[26px] bg-[#07285A] p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h3 className="mb-2 text-2xl font-medium text-white">Não sabe por onde começar?</h3>
              <p className="text-sm text-white/75">Agende uma avaliação e converse com nossa equipe.</p>
            </div>
            <a
              href="https://wa.me/5541992438487?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o."
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-[#F9D27A] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#07285A] transition-colors hover:bg-white"
            >
              Falar com a equipe →
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
