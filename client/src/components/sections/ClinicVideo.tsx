import { FadeIn } from "@/components/FadeIn";
import clinicVideo from "@assets/Inauguração_da_clínica_Nurali_✨_1771790054995.mp4";

export function ClinicVideo() {
  return (
    <section className="py-24 md:py-32 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <span className="uppercase tracking-[0.2em] text-[#C6A35A] font-medium text-xs mb-4 block">
            CONHEÇA NOSSO ESPAÇO
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-[#2B2B2B] mb-12">
            Inauguração Nuráli Odontologia
          </h2>
          
          <div className="relative aspect-video max-w-5xl mx-auto rounded-[24px] overflow-hidden shadow-2xl border-8 border-white">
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
