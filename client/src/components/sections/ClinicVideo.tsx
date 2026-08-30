import { FadeIn } from "@/components/FadeIn";
import spaceImage from "@assets/PHOTO-2026-02-23-11-45-25_1771864497732.jpg";

export function ClinicVideo() {
  return (
    <section data-nav-theme="light" className="py-28 md:py-36 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
           <span className="editorial-label mb-4 block">
            CONHEÇA NOSSO ESPAÇO
          </span>
           <h2 className="section-title text-[#1D1D1F] mb-12">
            Um espaço pensado para você
          </h2>
          
           <div className="relative aspect-[16/9] max-w-5xl mx-auto rounded-[28px] overflow-hidden shadow-2xl border border-[#1D1D1F]/10 p-2 bg-white">
             <img
               src={spaceImage}
               alt="Consultório preparado para uma experiência de cuidado confortável"
               className="w-full h-full object-cover object-[center_45%] rounded-[21px]"
             />
             <div className="absolute inset-x-2 bottom-2 p-6 md:p-10 bg-gradient-to-t from-black/55 to-transparent rounded-b-[21px] text-left">
               <p className="text-white text-sm md:text-base max-w-xl">
                 Conforto, privacidade e tecnologia para você se sentir bem em cada etapa.
               </p>
             </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
