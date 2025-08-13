import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

type HeroSectionProps = {
  imageSrc?: string;
};

const HeroSection = ({ imageSrc = "/katharine.png" }: HeroSectionProps) => {
  return (
		<section className="min-h-[80vh] md:min-h-screen gradient-hero flex items-center relative overflow-hidden">
			<div className="container mx-auto px-3 sm:px-4 py-10 md:py-20 grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-6">
					<h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground">
					  Seu <span className="text-primary">corpo</span> mudou. Sua <span className="text-primary">nutrição</span> também.
					</h1>
					<p className="text-lg md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
					  Planos personalizados para mulheres. <span className="text-primary">Conforto</span>, <span className="text-primary">energia</span> e <span className="text-primary">bem‑estar</span>.
					</p>
          </div>
          
				<div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
					<a href="#localizacao" className="inline-flex w-full sm:w-auto">
              <Button 
                size="lg" 
						className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold shadow-soft transition-smooth hover:shadow-lg hover:scale-105"
              >
                <Phone className="mr-2 h-5 w-5" />
                Agende sua consulta
              </Button>
            </a>
					<a href="#sobre" className="inline-flex w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="lg"
						className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-semibold transition-smooth hover:scale-105"
              >
                Saiba mais
              </Button>
            </a>
          </div>
          
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Menopausa e climatério: menos calorão e melhor sono</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>TPM e SOP: menos inchaço e desconfortos</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Equilíbrio hormonal e mais energia</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Atendimento acolhedor e personalizado</span>
            </div>
          </div>
        </div>
        
			<div className="relative animate-slide-up max-w-sm sm:max-w-md w-full mx-auto lg:max-w-none">
          <div className="relative rounded-3xl overflow-hidden shadow-soft">
            <img 
              src={imageSrc} 
              alt="Nutricionista Katharine Nicoli" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          </div>
          
				{/* Floating elements */}
				<div className="hidden sm:block absolute -top-6 -right-6 w-24 h-24 bg-accent rounded-full blur-xl opacity-60 animate-pulse"></div>
				<div className="hidden sm:block absolute -bottom-8 -left-8 w-32 h-32 bg-primary/20 rounded-full blur-xl opacity-40 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;