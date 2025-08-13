import { Quote, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type SectionProps = { id?: string };

const TestimonialsSection = ({ id }: SectionProps) => {
  const testimonials = [
    {
      name: "Mariana, 47",
      text: "Com a Katharine, os calorões diminuíram e voltei a dormir bem. Me sinto outra pessoa.",
      rating: 5,
      result: "Menos calorão e melhor sono"
    },
    {
      name: "Renata, 38",
      text: "Reduzi o inchaço e ganhei energia para o dia. O plano encaixou na minha rotina.",
      rating: 5,
      result: "Mais energia e leveza"
    },
    {
      name: "Ana Paula, 35",
      text: "Tenho SOP e nunca tinha visto resultados assim. Me senti acolhida e confiante.",
      rating: 5,
      result: "Sintomas da SOP sob controle"
    }
  ];

  return (
    <section id={id} className="py-14 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Depoimentos e <span className="text-primary">resultados</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-8"></div>
        </div>
        
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="group hover:shadow-soft transition-smooth hover:-translate-y-1 animate-slide-up border-0 bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <Quote className="h-8 w-8 text-primary/40" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                
                <div className="space-y-2">
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-primary font-medium">
                    {testimonial.result}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;