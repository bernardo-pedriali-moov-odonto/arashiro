import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";

export function Specialist() {
  return (
    <section id="specialist" className="py-24 md:py-32 bg-secondary text-secondary-foreground overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="flex flex-col justify-center">
            <FadeIn>
              <span className="uppercase tracking-[0.2em] text-primary font-medium text-sm mb-4 block">
                O Especialista
              </span>
              <h2 className="font-display text-4xl md:text-5xl mb-8 leading-tight">
                Dr. Nome Sobrenome
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="space-y-6 text-secondary-foreground/80 font-light leading-relaxed text-lg">
                <p>
                  Com mais de uma década dedicada à excelência em odontologia estética, o Dr. [Nome] é referência em reabilitação oral e design de sorrisos.
                </p>
                <p>
                  Sua abordagem une um olhar artístico apurado a uma técnica cirúrgica impecável, garantindo que cada paciente receba um tratamento exclusivo, minimamente invasivo e com resultados que superam expectativas.
                </p>
                <ul className="space-y-3 pt-6 border-t border-secondary-foreground/10">
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Especialista em Implantodontia pela USP</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Membro da Sociedade Brasileira de Odontologia Estética</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Pós-graduado em Harmonização Orofacial avançada</span>
                  </li>
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.4} className="mt-12">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 py-6 uppercase tracking-widest text-xs font-semibold shadow-lg shadow-black/20"
              >
                <a href="https://wa.me/5544999999999" target="_blank" rel="noopener noreferrer">
                  Fale com o Doutor
                </a>
              </Button>
            </FadeIn>
          </div>

          <div className="relative">
            <FadeIn direction="left" delay={0.2}>
              <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden rounded-sm bg-muted/10">
                {/* Placeholder for Specialist Photo */}
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop"
                  alt="Dr. Especialista"
                  className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
                {/* Decorative Elements */}
                <div className="absolute inset-0 border border-primary/20 m-4 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 bg-secondary/90 backdrop-blur-sm p-6 w-full translate-y-full hover:translate-y-0 transition-transform duration-300">
                  <p className="font-display italic text-lg text-center">"Cada sorriso é uma obra de arte única."</p>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
