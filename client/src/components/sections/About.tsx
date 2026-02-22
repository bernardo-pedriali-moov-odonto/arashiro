import { FadeIn } from "@/components/FadeIn";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
            <FadeIn direction="right">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                {/* elegant clinic interior or smiling patient */}
                <img
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop"
                  alt="Interior elegante da clínica Nuráli"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 border border-primary/30 m-4 sm:m-6 pointer-events-none rounded-sm"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-secondary -z-10 hidden md:block"></div>
            </FadeIn>
          </div>

          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <FadeIn delay={0.2}>
              <span className="uppercase tracking-[0.2em] text-primary font-medium text-sm mb-4 block">
                Nossa Essência
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8 leading-tight">
                Odontologia de <br />
                <span className="italic text-secondary">alto padrão</span>.
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.4}>
              <div className="space-y-6 text-foreground/70 font-light leading-relaxed">
                <p>
                  A Nuráli Odontologia nasceu do desejo de transformar a ida ao dentista em uma experiência agradável, sofisticada e livre de traumas. Unimos tecnologia de ponta, materiais premium e um atendimento minuciosamente personalizado.
                </p>
                <p>
                  Nosso ambiente foi projetado para transmitir paz e exclusividade, com cada detalhe pensado para o seu conforto. Acreditamos que a beleza de um sorriso está na harmonia perfeita com a sua identidade.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.6}>
              <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-border/50">
                <div>
                  <h4 className="font-display text-3xl text-primary mb-2">15+</h4>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">Anos de Experiência</p>
                </div>
                <div>
                  <h4 className="font-display text-3xl text-primary mb-2">5k+</h4>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground">Sorrisos Transformados</p>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
