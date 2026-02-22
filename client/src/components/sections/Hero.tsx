import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import watermark from "@assets/marca-dagua-03-scaled-e1771785265390_1771785330589.png";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary pt-20"
    >
      {/* Background Watermark/Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center">
        <img
          src={watermark}
          alt=""
          className="w-[120%] max-w-none object-cover sm:w-[80%] md:w-[60%] lg:w-[40%] mix-blend-overlay"
        />
      </div>

      {/* Elegant Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-secondary/80 to-secondary z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <FadeIn delay={0.2}>
          <span className="uppercase tracking-[0.3em] text-primary font-medium text-xs sm:text-sm mb-6 block">
            Excelência em Odontologia
          </span>
        </FadeIn>

        <FadeIn delay={0.4}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-secondary-foreground font-medium text-balance leading-[1.1] mb-8 max-w-4xl mx-auto">
            Transformando sorrisos com <span className="italic text-primary">arte</span> e <span className="italic text-primary">precisão</span>.
          </h1>
        </FadeIn>

        <FadeIn delay={0.6}>
          <p className="text-secondary-foreground/80 text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 text-balance">
            Uma experiência odontológica premium focada no seu bem-estar, conforto e em resultados estéticos incomparáveis.
          </p>
        </FadeIn>

        <FadeIn delay={0.8} className="flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-10 py-7 uppercase tracking-widest text-sm font-semibold shadow-[0_0_30px_rgba(201,169,110,0.3)] hover:shadow-[0_0_40px_rgba(201,169,110,0.5)] hover:-translate-y-1 transition-all duration-300"
          >
            <a href="https://wa.me/5544999999999" target="_blank" rel="noopener noreferrer">
              Agende sua Avaliação
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground rounded-none px-10 py-7 uppercase tracking-widest text-sm font-semibold transition-all duration-300 bg-transparent"
          >
            <a href="#treatments">Conheça os Tratamentos</a>
          </Button>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce z-10">
        <span className="text-primary/70 text-xs uppercase tracking-widest mb-2">Role para baixo</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
      </div>
    </section>
  );
}
