import { FadeIn } from "@/components/FadeIn";
import draAna from "@assets/Untitled_design_(3)_1788125808335.png";
import drLuiz from "@assets/Gemini_Generated_Image_qygndrqygndrqygn_1788125210282.jpeg";
import draGiovanna from "@assets/671816356_18178773283384628_3974816224339363587_n_1788126212711.jpg";

export function Specialist() {
  const specialists = [
    {
      name: "Dra. Ana Paula Chornobay Pereira",
      role: "Otorrino · Cirurgia Estética Orofacial · Medicina Estética",
      details: "Sócia fundadora · CRM-PR 35514 | RQE 29975",
      image: draAna
    },
    {
      name: "Prof. Dr. Luiz Felipe Pereira",
      role: "Próteses · Implantes",
      details: "Professor de Prótese Dentária · PUCPR",
      image: drLuiz
    },
    {
      name: "Dra. Giovanna Rodacki",
      role: "Cirurgiã-Dentista · Odontopediatria",
      details: "CROPR 40929 · Formada com honras pela UFPR · Atendimento a pacientes especiais",
      image: draGiovanna
    }
  ];

  return (
    <section id="specialist" data-nav-theme="light" className="relative z-10 border-y border-[#07285A]/10 bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="editorial-label mb-4 block">
               CORPO CLÍNICO
            </span>
             <h2 className="section-title text-[#07285A] mb-6">
               Profissionais que cuidam de cada detalhe
            </h2>
             <p className="text-[#07285A]/75 font-sans text-lg">
               Conheça os profissionais que fazem parte do Instituto Blanche.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {specialists.map((specialist, i) => (
            <FadeIn key={specialist.name} delay={i * 0.1} direction="up">
               <div className="group overflow-hidden rounded-[24px] border border-[#07285A]/10 bg-white shadow-[0_4px_24px_rgba(7,40,90,0.08)] hover:shadow-[0_16px_40px_rgba(7,40,90,0.14)] hover:-translate-y-1 transition-all duration-500">
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                   <img
                    src={specialist.image}
                    alt={specialist.name}
                     className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-6">
                   <h4 className="text-xl font-medium text-[#07285A] mb-2">{specialist.name}</h4>
                   <div className="inline-block bg-[#F9D27A] text-[#07285A] px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-semibold">
                    {specialist.role}
                  </div>
                   <p className="mt-3 text-xs leading-relaxed text-[#07285A]/75">{specialist.details}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
