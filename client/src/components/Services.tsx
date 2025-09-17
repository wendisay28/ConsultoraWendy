import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
    <section id="services" className="py-24 bg-muted/30" data-testid="section-services">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Target className="w-6 h-6 text-primary" />
            <Badge variant="outline" className="text-sm">Servicios Especializados</Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-services-title">
            Soluciones que Impulsan 
            <span className="text-primary"> Resultados Reales</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Como administradora de empresas, programadora y especialista en gestión cultural, 
            ofrezco consultoría integral que combina experiencia técnica con visión estratégica.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={service.id}
              className="group overflow-hidden hover-elevate transition-all duration-300 cursor-pointer border-0 shadow-lg"
              onClick={() => handleServiceClick(service.id)}
              data-testid={`card-service-${service.id}`}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge 
                    variant={service.color === "primary" ? "default" : "secondary"}
                    className="font-medium"
                  >
                    {service.badge}
                  </Badge>
                </div>
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  data-testid={`button-learn-more-${service.id}`}
                >
                  Saber Más
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary/5 rounded-2xl p-8 md:p-12">
          <Building className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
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
          >
            Consulta Estratégica Gratuita
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}