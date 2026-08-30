import { FadeIn } from "@/components/FadeIn";
import clinicInteriorImage from "@assets/Gemini_Generated_Image_9ckjf19ckjf19ckj_1788128135274.jpeg";
import clinicFacadeImage from "@assets/Gemini_Generated_Image_nsxvnbnsxvnbnsxv_1788128144782.jpeg";

export function ClinicVideo() {
  return (
    <section data-nav-theme="light" className="bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:mb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <FadeIn>
            <span className="editorial-label mb-4 block">ESTRUTURA</span>
            <h2 className="section-title max-w-2xl text-[#07285A]">
              Um ambiente pensado <span className="display-serif font-light italic">para você.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-sm pb-1 text-base leading-relaxed text-[#07285A]/75 lg:justify-self-end">
              Conforto e sofisticação em cada detalhe — da recepção ao centro cirúrgico.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.05fr_1fr]">
          <FadeIn direction="right" className="h-full">
            <figure className="group relative h-full min-h-[480px] overflow-hidden bg-white md:min-h-[680px]">
              <img
                src={clinicInteriorImage}
                alt="Consultório do Instituto Blanche"
                className="h-full w-full object-cover object-[center_50%] transition duration-700 ease-out group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#07285A]/75 to-transparent px-6 pb-6 pt-16 text-[9px] font-semibold uppercase tracking-[0.22em] text-white md:px-8 md:pb-8">
                Ambiente clínico
              </figcaption>
            </figure>
          </FadeIn>

          <div className="grid grid-rows-2 gap-2">
            <FadeIn delay={0.12} direction="left">
              <figure className="group relative h-full min-h-[280px] overflow-hidden bg-white md:min-h-0">
                <img
                  src={clinicFacadeImage}
                  alt="Fachada do Instituto Blanche"
                  className="h-full w-full object-cover object-[center_45%] transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#07285A]/75 to-transparent px-6 pb-6 pt-16 text-[9px] font-semibold uppercase tracking-[0.22em] text-white">
                  Fachada
                </figcaption>
              </figure>
            </FadeIn>
            <FadeIn delay={0.2} direction="left">
              <figure className="group relative h-full min-h-[280px] overflow-hidden bg-white md:min-h-0">
                <img
                  src={clinicInteriorImage}
                  alt="Consultório do Instituto Blanche"
                  className="h-full w-full object-cover object-[center_50%] transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#07285A]/75 to-transparent px-6 pb-6 pt-16 text-[9px] font-semibold uppercase tracking-[0.22em] text-white">
                  Consultório
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
