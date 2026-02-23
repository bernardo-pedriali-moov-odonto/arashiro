import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import drMohamed from "@assets/WhatsApp_Image_2026-02-23_at_11.51.58_1771864149694.jpeg";
import draHanin from "@assets/WhatsApp_Image_2026-02-23_at_11.52.01_1771864149202.jpeg";

export function Specialist() {
  const specialists = [
    {
      name: "Mohamed Moussa",
      role: "Implantodontista",
      image: drMohamed
    },
    {
      name: "Hanin Omais",
      role: "Especialista em HOF",
      image: draHanin
    }
  ];

  return (
    <section id="specialist" className="py-24 md:py-32 bg-[#E8DDC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-[#C6A35A] font-medium text-xs mb-4 block">
              NOSSA EQUIPE
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#2B2B2B] mb-6">
              Especialistas Dedicados a Transformar Sorrisos
            </h2>
            <p className="text-[#6F6B64] font-sans font-light text-lg">
              Técnica, ética e cuidado em cada atendimento. Nuráli Odontologia — Foz do Iguaçu, Paraná.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {specialists.map((specialist, i) => (
            <FadeIn key={specialist.name} delay={i * 0.1} direction="up">
              <div className="group bg-[#FAF8F4] rounded-[16px] overflow-hidden shadow-[0_4px_24px_rgba(43,43,43,0.07)] hover:shadow-[0_8px_40px_rgba(198,163,90,0.15)] hover:scale-[1.02] transition-all duration-500">
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={specialist.image}
                    alt={specialist.name}
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  />
                </div>
                <div className="p-6">
                  <h4 className="font-serif text-xl text-[#2B2B2B] mb-2">{specialist.name}</h4>
                  <div className="inline-block bg-[#F2EDE4] text-[#C6A35A] px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold">
                    {specialist.role}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
