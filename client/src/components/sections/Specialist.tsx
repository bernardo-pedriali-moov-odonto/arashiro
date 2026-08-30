import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import drMohamed from "@assets/Untitled_design_(28)_1771864194480.png";
import draHanin from "@assets/Untitled_design_(29)_1771864194478.png";

export function Specialist() {
  const specialists = [
    {
      name: "Dr. Mohamed Moussa",
      role: "Implantodontista · Sócio fundador",
      image: drMohamed
    },
    {
      name: "Dra. Hanin Omais",
      role: "Especialista em estética",
      image: draHanin
    }
  ];

  return (
    <section id="specialist" data-nav-theme="light" className="py-28 md:py-36 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="editorial-label mb-4 block">
              NOSSA EQUIPE
            </span>
             <h2 className="section-title text-[#1D1D1F] mb-6">
              Especialistas Dedicados a Transformar Sorrisos
            </h2>
             <p className="text-[#706E69] font-sans text-lg">
              Experiência clínica, escuta genuína e precisão para cuidar do seu sorriso com mais tranquilidade.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {specialists.map((specialist, i) => (
            <FadeIn key={specialist.name} delay={i * 0.1} direction="up">
               <div className="group bg-[#F1EFEA] rounded-[24px] overflow-hidden shadow-[0_4px_24px_rgba(29,29,31,0.07)] hover:shadow-[0_16px_40px_rgba(29,29,31,0.12)] hover:-translate-y-1 transition-all duration-500">
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                   <img
                    src={specialist.image}
                    alt={specialist.name}
                     className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-6">
                   <h4 className="text-xl font-medium text-[#1D1D1F] mb-2">{specialist.name}</h4>
                   <div className="inline-block bg-[#FAFAF8] text-[#837773] px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold">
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
