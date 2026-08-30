import { Instagram, Facebook, MapPin, Phone } from "lucide-react";
import logoIcon from "@assets/instituto-blanche-icon-new.png";

export function Footer() {
  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-[#07285A] pb-12 pt-24 text-white">
      {/* Watermark Logo Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
         <span className="display-serif italic text-[20vw] select-none">Blanche</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="lg:col-span-1">
            <a href="#hero" className="group mb-8 inline-flex flex-col items-start" aria-label="Instituto Blanche, início">
              <img
                src={logoIcon}
                alt="Símbolo do Instituto Blanche"
                className="h-16 w-16 object-contain"
              />
              <span className="mt-3 text-lg font-bold leading-none tracking-[-0.025em] text-white">Instituto Blanche</span>
              <span className="mt-1 text-[8px] leading-none tracking-[0.17em] text-white/90">Medicina e Odontologia</span>
            </a>
             <p className="text-white/85 font-sans text-sm leading-relaxed mb-8">
               Uma experiência de bem-estar conduzida por tecnologia, precisão e atenção genuína.
            </p>
            <div className="flex gap-4">
                <a href="https://www.instagram.com/institutoblanche/" target="_blank" rel="noopener noreferrer" aria-label="Instagram do Instituto Blanche" className="w-10 h-10 rounded-full border border-[#F9D27A]/60 flex items-center justify-center text-[#F9D27A] hover:bg-[#F9D27A] hover:text-[#07285A] hover:border-[#F9D27A] transition-all">
                <Instagram size={18} />
              </a>
                <a href="https://www.facebook.com/profile.php?id=61582835570480" target="_blank" rel="noopener noreferrer" aria-label="Facebook do Instituto Blanche" className="w-10 h-10 rounded-full border border-[#F9D27A]/60 flex items-center justify-center text-[#F9D27A] hover:bg-[#F9D27A] hover:text-[#07285A] hover:border-[#F9D27A] transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
             <h4 className="font-medium text-base mb-8 text-white">Explorar</h4>
            <ul className="space-y-4">
                <li><a href="#hero" className="text-white/80 hover:text-white transition-colors text-sm">Início</a></li>
                <li><a href="#treatments" className="text-white/80 hover:text-white transition-colors text-sm">Tratamentos</a></li>
                <li><a href="#about" className="text-white/80 hover:text-white transition-colors text-sm">Sobre nós</a></li>
                <li><a href="#testimonials" className="text-white/80 hover:text-white transition-colors text-sm">Depoimentos</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-medium text-base mb-8 text-white">Tratamentos</h4>
            <ul className="space-y-4">
                <li className="text-white/75 text-sm">Cirurgia Estética Orofacial</li>
                <li className="text-white/75 text-sm">Próteses Dentárias</li>
                <li className="text-white/75 text-sm">Implantes Dentários</li>
                <li className="text-white/75 text-sm">Odontopediatria</li>
            </ul>
          </div>

          <div>
             <h4 className="font-medium text-base mb-8 text-white">Instituto Blanche</h4>
            <ul className="space-y-6">
                <li className="flex gap-3 text-white/75 text-sm leading-relaxed">
                  <MapPin size={18} className="text-[#F9D27A] shrink-0" />
                 <span>Atendimento com hora marcada<br/>Consulte nossa equipe</span>
              </li>
                <li className="flex gap-3 text-white/75 text-sm">
                  <Phone size={18} className="text-[#F9D27A] shrink-0" />
                 <span>Agendamentos pelo WhatsApp</span>
              </li>
            </ul>
          </div>

        </div>

          <div className="border-t border-white/30 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-white/70 text-xs">
           <p>© {new Date().getFullYear()} Instituto Blanche – Medicina e Odontologia. Todos os direitos reservados.</p>
           <p>Responsável Técnica: Dra. Ana Paula Chornobay Pereira – CRM-PR 35514 | RQE 29975</p>
        </div>
      </div>
    </footer>
  );
}
