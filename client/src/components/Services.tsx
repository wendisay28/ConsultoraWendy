import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useInView } from "react-intersection-observer";
import { 
  ShoppingCart, 
  Users, 
  Lightbulb, 
  Presentation, 
  Building, 
  Target,
  ArrowRight
} from "lucide-react";
import ecommerceImage from "@assets/generated_images/Ecommerce_consulting_workspace_setup_4fd3983e.png";
import linkedinImage from "@assets/generated_images/LinkedIn_strategy_consultation_meeting_77038555.png";
import workshopImage from "@assets/generated_images/Corporate_creativity_innovation_workshop_f6072eaa.png";
import techImage from "@assets/generated_images/Technology_conference_school_presentation_d6f54083.png";

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  icon: React.ReactNode;
  badge: string;
  color: "primary" | "accent" | "emerald" | "blue";
}

interface ServicesProps {
  onServiceSelect?: (serviceId: string) => void;
}

export default function Services({ onServiceSelect }: ServicesProps) {
  const { ref: servicesRef, inView } = useInView({ threshold: 0.2 });
  const { ref: headerRef, inView: headerInView } = useInView({ threshold: 0.5 });
  //todo: remove mock functionality
  const services: Service[] = [
    {
      id: "ecommerce",
      title: "Consultoría Ecommerce",
      description: "Optimiza tu tienda online con estrategias probadas que aumentan las conversiones y maximizan los ingresos.",
      features: ["Optimización de conversiones", "Estrategias de marketing digital", "Análisis de competencia", "UX/UI para ventas"],
      image: ecommerceImage,
      icon: <ShoppingCart className="w-8 h-8" />,
      badge: "Más Popular",
      color: "primary"
    },
    {
      id: "linkedin",
      title: "LinkedIn para Startups",
      description: "Domina LinkedIn para conseguir trabajo en startups con estrategias de networking y personal branding efectivas.",
      features: ["Personal branding", "Networking estratégico", "Optimización de perfil", "Content strategy"],
      image: linkedinImage,
      icon: <Users className="w-8 h-8" />,
      badge: "Especializado",
      color: "accent"
    },
    {
      id: "workshops",
      title: "Talleres de Creatividad",
      description: "Impulsa la innovación en tu empresa con talleres prácticos de creatividad y pensamiento disruptivo.",
      features: ["Design thinking", "Innovación colaborativa", "Metodologías ágiles", "Cultura empresarial"],
      image: workshopImage,
      icon: <Lightbulb className="w-8 h-8" />,
      badge: "Corporativo",
      color: "emerald"
    },
    {
      id: "conferences",
      title: "Conferencias Tecnológicas",
      description: "Inspire a la próxima generación con conferencias sobre tecnología, startups y emprendimiento.",
      features: ["Educación tecnológica", "Inspiración emprendedora", "Casos de éxito reales", "Mentoría"],
      image: techImage,
      icon: <Presentation className="w-8 h-8" />,
      badge: "Educativo",
      color: "blue"
    }
  ];

  const handleServiceClick = (serviceId: string) => {
    onServiceSelect?.(serviceId);
    console.log(`Selected service: ${serviceId}`);
  };

  return (
    <section id="services" className="py-24 bg-muted/30 relative overflow-hidden" data-testid="section-services">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-accent/5 rounded-full blur-2xl animate-float-delayed" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header with Animations */}
        <div ref={headerRef} className="text-center mb-16">
          <div className={`flex items-center justify-center gap-2 mb-4 ${
            headerInView ? 'animate-slide-up' : 'opacity-0'
          }`}>
            <Target className="w-6 h-6 text-primary animate-pulse" />
            <Badge variant="outline" className="text-sm animate-scale-in">Servicios Especializados</Badge>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
            headerInView ? 'animate-slide-up-delayed' : 'opacity-0'
          }`} data-testid="text-services-title">
            Soluciones que Impulsan 
            <span className="animate-gradient-text"> Resultados Reales</span>
          </h2>
          <p className={`text-xl text-muted-foreground max-w-3xl mx-auto ${
            headerInView ? 'animate-slide-up' : 'opacity-0'
          }`} style={{ animationDelay: '0.4s' }}>
            Como administradora de empresas, programadora y especialista en gestión cultural, 
            ofrezco consultoría integral que combina experiencia técnica con visión estratégica.
          </p>
        </div>

        {/* Services Grid with Staggered Animations */}
        <div ref={servicesRef} className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={service.id}
              className={`group overflow-hidden hover-elevate transition-all duration-500 cursor-pointer border-0 shadow-lg stagger-item ${
                inView ? 'animate-slide-up' : 'opacity-0 translate-y-8'
              }`}
              onClick={() => handleServiceClick(service.id)}
              data-testid={`card-service-${service.id}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative overflow-hidden group">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="absolute top-4 right-4 transform group-hover:scale-110 transition-transform duration-300">
                  <Badge 
                    variant={service.color === "primary" ? "default" : "secondary"}
                    className="font-medium animate-pulse-glow"
                  >
                    {service.badge}
                  </Badge>
                </div>
                
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-lg p-2 group-hover:bg-white/30 transition-all duration-300">
                  <div className="text-white group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Hover overlay with additional info */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end">
                  <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm font-medium">Descubre más sobre {service.title}</p>
                  </div>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-all duration-300 group-hover:scale-105">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex} 
                      className="flex items-center gap-3 stagger-item animate-slide-in-left"
                      style={{ animationDelay: `${(index * 0.2) + (featureIndex * 0.1)}s` }}
                    >
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:shadow-lg group-hover:scale-105"
                  data-testid={`button-learn-more-${service.id}`}
                >
                  Saber Más
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section with Animation */}
        <div className={`text-center bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 relative overflow-hidden ${
          inView ? 'animate-scale-in' : 'opacity-0 scale-95'
        }`} style={{ animationDelay: '0.8s' }}>
          {/* Animated background elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-4 right-4 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-float" />
            <div className="absolute bottom-4 left-4 w-24 h-24 bg-accent/10 rounded-full blur-lg animate-float-delayed" />
          </div>
          
          <Building className="w-12 h-12 text-primary mx-auto mb-4 animate-bounce" />
          <h3 className="text-2xl md:text-3xl font-bold mb-4 animate-gradient-text">
            ¿Necesitas una Solución Personalizada?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Cada empresa es única. Creemos juntos una estrategia personalizada 
            que se adapte perfectamente a tus objetivos de negocio.
          </p>
          <Button 
            size="lg"
            onClick={() => handleServiceClick("custom")}
            data-testid="button-custom-solution"
            className="animate-pulse-glow hover:scale-105 transition-all duration-300"
          >
            Consulta Estratégica Gratuita
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}