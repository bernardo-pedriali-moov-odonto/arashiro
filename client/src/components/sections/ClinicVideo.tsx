import { FadeIn } from "@/components/FadeIn";
import clinicVideo from "@assets/Inauguração_da_clínica_Nurali_✨_1771790054995.mp4";

export function ClinicVideo() {
  return (
    <section className="py-28 md:py-36 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
           <span className="editorial-label mb-4 block">
            CONHEÇA NOSSO ESPAÇO
          </span>
           <h2 className="section-title text-[#1D1D1F] mb-12">
            Inauguração Nuráli Odontologia
          </h2>
          
           <div className="relative aspect-video max-w-5xl mx-auto rounded-[28px] overflow-hidden shadow-2xl border border-[#1D1D1F]/10 p-2 bg-white">
            <video 
              src={clinicVideo} 
              controls 
              className="w-full h-full object-cover"
              poster="https://images.unsplash.com/photo-1629909608135-ca29ed9c4bb0?q=80&w=2000&auto=format&fit=crop"
            >
              Seu navegador não suporta vídeos.
            </video>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
