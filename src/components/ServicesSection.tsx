import { Flame, Activity, Heart, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type SectionProps = { id?: string };

const ServicesSection = ({ id }: SectionProps) => {
  const services = [
    {
      icon: Flame,
      title: "Reduzir calorão e inchaço",
      description: "Estratégias para aliviar os desconfortos da menopausa e do dia a dia.",
      features: ["Hidratação e fibras", "Ajustes térmicos", "Combate à retenção"]
    },
    {
      icon: Activity,
      title: "Mais energia e disposição",
      description: "Plano alimentar possível que sustenta seu ritmo sem oscilações de humor.",
      features: ["Combinações balanceadas", "Rotina realista", "Sono e recuperação"]
    },
    {
      icon: Heart,
      title: "Equilíbrio hormonal",
      description: "Suporte nutricional para TPM, SOP e endometriose com foco em qualidade de vida.",
      features: ["Anti-inflamatória", "Ciclo regulado", "Sintomas sob controle"]
    },
    {
      icon: Leaf,
      title: "Menopausa com mais bem-estar",
      description: "Acompanhamento acolhedor para climatério com foco em autonomia e conforto.",
      features: ["Acolhimento", "Ajustes contínuos", "Resultados reais"]
    }
  ];

  return (
    <section id={id} className="py-14 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span className="text-primary">Problemas que eu resolvo</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Foco em reduzir sintomas e recuperar sua qualidade de vida
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-8"></div>
        </div>
        
				<div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-soft transition-smooth hover:-translate-y-2 animate-slide-up border-0 bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-smooth">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center justify-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;