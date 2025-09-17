import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import professionalHeadshot from "@assets/generated_images/Professional_consultant_headshot_portrait_338cd571.png";

interface Testimonial {
  id: string;
  name: string;
  title: string;
  company: string;
  image: string;
  rating: number;
  testimonial: string;
  results: string;
}

interface TestimonialsProps {
  autoPlay?: boolean;
  interval?: number;
}

export default function Testimonials({ autoPlay = true, interval = 5000 }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);

  //todo: remove mock functionality
  const testimonials: Testimonial[] = [
    {
      id: "maria-gonzalez",
      name: "María González",
      title: "CEO",
      company: "EcoShop Perú",
      image: "https://images.unsplash.com/photo-1494790108755-2616b2e0beb0?w=100&h=100&fit=crop&crop=face&auto=format",
      rating: 5,
      testimonial: "Wendy transformó completamente nuestro ecommerce. En 6 meses pasamos de 50 pedidos mensuales a más de 500. Su enfoque estratégico y conocimiento técnico son incomparables.",
      results: "900% aumento en ventas online"
    },
    {
      id: "carlos-mendoza",
      name: "Carlos Mendoza",
      title: "Founder",
      company: "TechStart Colombia",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face&auto=format",
      rating: 5,
      testimonial: "Gracias a las estrategias de LinkedIn de Wendy, conseguí conectar con los inversionistas correctos. Su metodología me ayudó a conseguir $1.5M en inversión Serie A.",
      results: "$1.5M en funding conseguido"
    },
    {
      id: "ana-rodriguez",
      name: "Ana Rodríguez",
      title: "Directora de RH",
      company: "InnovaCorp México",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format",
      rating: 5,
      testimonial: "Los talleres de creatividad de Wendy revolucionaron nuestra cultura organizacional. El equipo está más motivado y hemos lanzado 3 productos innovadores este año.",
      results: "40% mejora en engagement"
    },
    {
      id: "miguel-torres",
      name: "Miguel Torres",
      title: "Director Académico",
      company: "Colegio San Patricio",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format",
      rating: 5,
      testimonial: "Las conferencias de Wendy sobre tecnología y startups inspiraron a nuestros estudiantes. Muchos ahora están interesados en carreras STEM y emprendimiento.",
      results: "85% mayor interés en STEM"
    },
    {
      id: "lucia-santos",
      name: "Lucía Santos",
      title: "Gerente de Marketing",
      company: "Retail Plus Chile",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face&auto=format",
      rating: 5,
      testimonial: "Wendy es una consultora excepcional. Su experiencia como programadora y administradora de empresas le da una perspectiva única que otros consultores no tienen.",
      results: "ROI 350% en 4 meses"
    }
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const timer = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isAutoPlaying, interval, testimonials.length]);

  const handlePrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
    console.log("Previous testimonial");
  };

  const handleNext = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
    console.log("Next testimonial");
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    console.log(`Jump to testimonial ${index}`);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
    console.log(`Auto play ${!isAutoPlaying ? 'enabled' : 'disabled'}`);
  };

  return (
    <section id="testimonials" className="py-24 bg-muted/30" data-testid="section-testimonials">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Quote className="w-6 h-6 text-primary" />
            <Badge variant="outline">Testimonios</Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-testimonials-title">
            Escucha a Nuestros 
            <span className="text-primary"> Clientes Satisfechos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubre cómo empresas como la tuya han logrado un crecimiento extraordinario 
            con nuestras estrategias de consultoría especializadas.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div 
          className="relative max-w-4xl mx-auto mb-12"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(autoPlay)}
        >
          <Card className="overflow-hidden shadow-2xl border-0">
            <CardContent className="p-0">
              <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 p-8 md:p-12">
                {/* Quote Icon */}
                <Quote className="absolute top-6 right-6 w-12 h-12 text-primary/20" />
                
                {/* Current Testimonial */}
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  {/* Avatar and Info */}
                  <div className="flex-shrink-0 text-center">
                    <img 
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover ring-4 ring-white shadow-lg"
                      data-testid="testimonial-avatar"
                    />
                    <h4 className="font-bold text-lg">{testimonials[currentIndex].name}</h4>
                    <p className="text-muted-foreground text-sm">{testimonials[currentIndex].title}</p>
                    <p className="text-primary font-medium text-sm">{testimonials[currentIndex].company}</p>
                    
                    {/* Rating */}
                    <div className="flex justify-center mt-2 mb-4">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Results Badge */}
                    <Badge variant="secondary" className="font-medium">
                      {testimonials[currentIndex].results}
                    </Badge>
                  </div>

                  {/* Testimonial Text */}
                  <div className="flex-1">
                    <blockquote className="text-lg md:text-xl leading-relaxed text-center md:text-left italic">
                      "{testimonials[currentIndex].testimonial}"
                    </blockquote>
                  </div>
                </div>

                {/* Navigation Arrows */}
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm hover:bg-white"
                  onClick={handlePrevious}
                  data-testid="button-testimonial-prev"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm hover:bg-white"
                  onClick={handleNext}
                  data-testid="button-testimonial-next"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex 
                    ? "bg-primary scale-125" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                data-testid={`testimonial-dot-${index}`}
              />
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary" data-testid="stat-satisfied-clients">150+</div>
            <div className="text-muted-foreground">Clientes Satisfechos</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary" data-testid="stat-average-rating">4.9</div>
            <div className="text-muted-foreground">Calificación Promedio</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary" data-testid="stat-projects-completed">98%</div>
            <div className="text-muted-foreground">Proyectos Exitosos</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-primary" data-testid="stat-retention-rate">95%</div>
            <div className="text-muted-foreground">Clientes Recurrentes</div>
          </div>
        </div>

        {/* Auto-play Toggle */}
        <div className="text-center mt-8">
          <Button 
            variant="ghost" 
            onClick={toggleAutoPlay}
            className="text-sm"
            data-testid="button-autoplay-toggle"
          >
            {isAutoPlaying ? "Pausar" : "Reproducir"} Automático
          </Button>
        </div>
      </div>
    </section>
  );
}