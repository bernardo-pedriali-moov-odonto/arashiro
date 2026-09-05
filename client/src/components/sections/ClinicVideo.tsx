import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/FadeIn";

import facadeOne from "@assets/unnamed_(1)_1788615525263.webp";
import receptionWide from "@assets/unnamed_(2)_1788615525269.webp";
import operatoryMirror from "@assets/unnamed_(3)_1788615525269.webp";
import operatory from "@assets/unnamed_(4)_1788615525269.webp";
import consultationRoom from "@assets/unnamed_(5)_1788615525270.webp";
import lounge from "@assets/unnamed_(6)_1788615525270.webp";
import reception from "@assets/unnamed_(7)_1788615525270.webp";
import receptionDetail from "@assets/unnamed_(8)_1788615525270.webp";
import facadeTwo from "@assets/unnamed_1788615525270.webp";

const gallery = [
  { src: receptionWide, alt: "Recepção da Hadiant Clinic", label: "Recepção" },
  { src: operatoryMirror, alt: "Consultório odontológico da Hadiant Clinic", label: "Consultório" },
  { src: facadeOne, alt: "Fachada da Hadiant Clinic", label: "Fachada" },
  { src: consultationRoom, alt: "Sala de atendimento da Hadiant Clinic", label: "Atendimento" },
  { src: lounge, alt: "Espaço de espera da Hadiant Clinic", label: "Acolhimento" },
  { src: operatory, alt: "Estrutura do consultório da Hadiant Clinic", label: "Tecnologia" },
  { src: reception, alt: "Balcão de recepção da Hadiant Clinic", label: "Recepção" },
  { src: receptionDetail, alt: "Detalhes do ambiente da Hadiant Clinic", label: "Conforto" },
  { src: facadeTwo, alt: "Entrada da Hadiant Clinic", label: "Hadiant Clinic" },
];

function RotatingImage({
  index,
  priority = false,
  className = "",
}: {
  index: number;
  priority?: boolean;
  className?: string;
}) {
  const image = gallery[index];

  return (
    <AnimatePresence mode="sync">
      <motion.img
        key={image.src}
        src={image.src}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        initial={{ opacity: 0, scale: 1.025 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
    </AnimatePresence>
  );
}

export function ClinicVideo() {
  const reduceMotion = useReducedMotion();
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setCycle((current) => (current + 1) % gallery.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const featured = [cycle, (cycle + 3) % gallery.length, (cycle + 6) % gallery.length];

  return (
    <section data-nav-theme="light" className="overflow-hidden bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:mb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <FadeIn>
            <span className="editorial-label mb-4 block">ESTRUTURA</span>
            <h2 className="section-title max-w-2xl text-[#3f3730]">
              Um ambiente pensado <span className="display-serif font-light italic">para você.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-sm pb-1 text-base leading-relaxed text-[#3f3730]/75 lg:justify-self-end">
              Conforto e sofisticação em cada detalhe — da recepção ao consultório.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.05fr_1fr]">
          <FadeIn direction="right" className="h-full">
            <figure className="group relative h-[480px] overflow-hidden bg-[#EFEEEB] md:h-[680px]">
              <RotatingImage index={featured[0]} priority className="object-center transition-transform duration-700 group-hover:scale-[1.03]" />
              <figcaption className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-[#3f3730]/75 to-transparent px-6 pb-6 pt-16 text-[9px] font-semibold uppercase tracking-[0.22em] text-white md:px-8 md:pb-8">
                {gallery[featured[0]].label}
              </figcaption>
            </figure>
          </FadeIn>

          <div className="grid h-[560px] grid-rows-2 gap-2 md:h-[680px]">
            <FadeIn delay={0.12} direction="left">
              <figure className="group relative h-full min-h-0 overflow-hidden bg-[#EFEEEB]">
                <RotatingImage index={featured[1]} className="object-center transition-transform duration-700 group-hover:scale-[1.03]" />
                <figcaption className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-[#3f3730]/75 to-transparent px-6 pb-6 pt-16 text-[9px] font-semibold uppercase tracking-[0.22em] text-white">
                  {gallery[featured[1]].label}
                </figcaption>
              </figure>
            </FadeIn>
            <FadeIn delay={0.2} direction="left">
              <figure className="group relative h-full min-h-0 overflow-hidden bg-[#EFEEEB]">
                <RotatingImage index={featured[2]} className="object-center transition-transform duration-700 group-hover:scale-[1.03]" />
                <figcaption className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-[#3f3730]/75 to-transparent px-6 pb-6 pt-16 text-[9px] font-semibold uppercase tracking-[0.22em] text-white">
                  {gallery[featured[2]].label}
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </div>
      </div>

      <FadeIn className="mt-10 md:mt-14">
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-28" />
          <div className="clinic-gallery-marquee flex w-max gap-3 px-3 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            {[...gallery, ...gallery].map((image, index) => (
              <figure
                key={`${image.src}-${index}`}
                className="group relative h-56 w-40 shrink-0 overflow-hidden rounded-[18px] bg-[#EFEEEB] md:h-72 md:w-52"
              >
                <img
                  src={image.src}
                  alt={index < gallery.length ? image.alt : ""}
                  aria-hidden={index >= gallery.length}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3f3730]/70 to-transparent px-4 pb-4 pt-12 text-[8px] font-semibold uppercase tracking-[0.18em] text-white">
                  {image.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}