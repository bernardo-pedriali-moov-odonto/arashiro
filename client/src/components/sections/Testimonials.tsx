import { FadeIn } from "@/components/FadeIn";
import { Star } from "lucide-react";
import jessicaPhoto from "@assets/unnamed_(3)_1791896185535.png";
import emillyPhoto from "@assets/unnamed_(2)_1791896185534.png";
import ednaraPhoto from "@assets/unnamed_(1)_1791896185532.png";
import cristianePhoto from "@assets/unnamed_(4)_1791896185535.png";

const testimonials = [
  {
    name: "Jéssica Talita Monteiro",
    text: "Ótimo atendimento pelos profissionais desde a recepção a sala do consultório, um serviço oferecido de qualidade e um ambiente acolhedor.",
    photo: jessicaPhoto,
  },
  {
    name: "Ivonne Vergara",
    text: "Atendimento impecável, de cara a recepcionista Wanessa é extremamente atenciosa, logo em seguida o atendimento do Dr. Helano e Dra. Helloyse são incríveis, são de uma delicadeza com o paciente, uma preocupação que haja conforto...",
  },
  {
    name: "Emilly Cindy",
    text: "Ótimo atendimento, a clínica é linda, com excelentes profissionais que mudaram meu sorriso, estou muito satisfeita ❤️",
    photo: emillyPhoto,
  },
  {
    name: "Ednara Moura Moura",
    text: "Ambiente aconchegante, atendimento maravilhoso da recepcionista aos Dr. Super indico e não abro mais mãos. Amo ❤️😍 Muito satisfeita com o resultado de todo o meu tratamento!",
    photo: ednaraPhoto,
  },
  {
    name: "Julia Gomes",
    text: "Umas das melhores clínicas odontológicas que eu ja conheci, fácil de encontrar, profissionais muito bons, ambiente maravilhoso e preço acessível!",
  },
  {
    name: "Cristiane Mamede",
    text: "Clínica maravilhosa, ambiente agradável e a recepcionista Wanessa super atenciosa. Eu e meu filho fomos atendidos pela Dra. Larissa que além de ser uma profissional incrível, é super delicada, paciente e possui um trabalho impecável.",
    photo: cristianePhoto,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" data-nav-theme="dark" className="bg-[#3f3730] py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="text-white/85 text-[10px] font-semibold uppercase tracking-[0.24em] mb-4 block">
              DEPOIMENTOS
            </span>
             <h2 className="section-title text-white mb-6">
              O Que Nossos Pacientes Dizem
            </h2>
             <p className="text-white/85 text-lg">
                Avaliações reais compartilhadas por nossos pacientes no Google.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.2} direction="up">
               <div className="bg-white/[0.12] border border-white/25 p-8 md:p-10 h-full flex flex-col rounded-[22px] hover:bg-white/[0.18] hover:border-white/45 transition-all duration-300">
                 <div className="mb-6 flex items-center justify-between">
                   <div className="flex gap-1 text-[#EFDCB5]" aria-label="5 de 5 estrelas">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                   </div>
                   <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/70">
                     Google
                   </span>
                </div>
                  <p className="text-white/95 display-serif italic text-xl leading-relaxed mb-8 flex-grow">
                  "{item.text}"
                </p>
                <div className="flex items-center gap-4">
                    {item.photo ? (
                      <img
                        src={item.photo}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFDCB5] font-medium text-[#3f3730]"
                      >
                        {item.name[0]}
                      </div>
                    )}
                  <div>
                     <h4 className="font-medium text-lg text-white">{item.name}</h4>
                       <p className="text-[11px] text-white/75 uppercase tracking-[0.14em]">Paciente Hadiant</p>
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
