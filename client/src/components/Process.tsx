import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  ChartPie, 
  Rocket, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle,
  Clock,
  Users
} from "lucide-react";

interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
  duration: string;
}

interface ProcessProps {
  onGetStarted?: () => void;
}

export default function Process({ onGetStarted }: ProcessProps) {
  //todo: remove mock functionality
  const processSteps: ProcessStep[] = [
    {
      step: 1,
      title: "Descubrimiento y Análisis",
      description: "Analizamos profundamente tu negocio, objetivos y desafíos actuales para crear una base sólida.",
      icon: <Search className="w-8 h-8" />,
      details: [
        "Auditoría completa del negocio",
        "Análisis de competencia",
        "Identificación de oportunidades",
        "Definición de objetivos SMART"
      ],
      duration: "1-2 semanas"
    },
    {
      step: 2,
      title: "Estrategia y Planificación",
      description: "Desarrollamos un plan estratégico personalizado con metodologías probadas y métricas claras.",
      icon: <ChartPie className="w-8 h-8" />,
      details: [
        "Plan estratégico detallado",
        "Roadmap de implementación",
        "KPIs y métricas de éxito",
        "Presupuesto y recursos"
      ],
      duration: "1 semana"
    },
    {
      step: 3,
      title: "Implementación y Ejecución",
      description: "Ejecutamos las estrategias con acompañamiento continuo y ajustes según los resultados.",
      icon: <Rocket className="w-8 h-8" />,
      details: [
        "Implementación por fases",
        "Monitoreo continuo",
        "Ajustes en tiempo real",
        "Capacitación del equipo"
      ],
      duration: "2-6 meses"
    },
    {
      step: 4,
      title: "Resultados y Crecimiento",
      description: "Medimos el impacto, optimizamos resultados y planificamos el crecimiento sostenible.",
      icon: <TrendingUp className="w-8 h-8" />,
      details: [
        "Análisis de resultados",
        "Reporte de impacto",
        "Plan de crecimiento",
        "Soporte continuo"
      ],
      duration: "Continuo"
    }
  ];

  const handleGetStarted = () => {
    onGetStarted?.();
    console.log("Process - Get Started clicked");
  };

  const handleStepClick = (stepNumber: number) => {
    console.log(`Process step ${stepNumber} clicked`);
  };

  return (
    <section id="process" className="py-24 bg-background" data-testid="section-process">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckCircle className="w-6 h-6 text-primary" />
            <Badge variant="outline">Nuestro Proceso</Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-process-title">
            Pasos Simples para el 
            <span className="text-primary"> Éxito Digital</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nuestro proceso probado garantiza que tu crecimiento digital sea fluido y efectivo. 
            Cada fase está diseñada para maximizar resultados y minimizar riesgos.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative max-w-6xl mx-auto mb-16">
          {/* Connection Lines - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 transform -translate-y-1/2 z-0"></div>

          <div className="grid lg:grid-cols-4 gap-8 relative z-10">
            {processSteps.map((step, index) => (
              <Card 
                key={step.step}
                className="group hover-elevate transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary/20 relative"
                onClick={() => handleStepClick(step.step)}
                data-testid={`card-process-step-${step.step}`}
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">
                    {step.step}
                  </div>
                </div>

                <CardContent className="p-6 pt-8">
                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      {step.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Duration Badge */}
                  <div className="flex justify-center mb-6">
                    <Badge variant="secondary" className="gap-1">
                      <Clock className="w-3 h-3" />
                      {step.duration}
                    </Badge>
                  </div>

                  {/* Details List */}
                  <div className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{detail}</span>
                      </div>
                    ))}
                  </div>

                  {/* Step Indicator Arrow */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2 text-primary">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Success Guarantee */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Users className="w-10 h-10 text-primary" />
            </div>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Garantía de Resultados
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Estamos tan seguros de nuestro proceso que ofrecemos garantía de satisfacción. 
            Si no ves resultados medibles en los primeros 90 días, trabajamos gratis hasta conseguirlos.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="guarantee-stat-1">90 días</div>
              <div className="text-sm text-muted-foreground">Garantía de Resultados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="guarantee-stat-2">24/7</div>
              <div className="text-sm text-muted-foreground">Soporte Disponible</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="guarantee-stat-3">100%</div>
              <div className="text-sm text-muted-foreground">Transparencia</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">
            ¿Listo para Comenzar tu Transformación Digital?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Da el primer paso hacia el crecimiento de tu negocio. 
            Agenda una consulta gratuita y descubre cómo podemos ayudarte.
          </p>
          
          <Button 
            size="lg"
            onClick={handleGetStarted}
            data-testid="button-start-process"
          >
            Comenzar Mi Proceso Ahora
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}