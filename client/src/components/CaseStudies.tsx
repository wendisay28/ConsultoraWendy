import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInView } from "react-intersection-observer";
import { TrendingUp, Users, Target, Award, ArrowRight } from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  description: string;
  results: string;
  category: string;
  tags: string[];
  metrics: { label: string; value: string; change: string }[];
}

interface CaseStudiesProps {
  onViewMore?: (caseId: string) => void;
}

export default function CaseStudies({ onViewMore }: CaseStudiesProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const { ref: sectionRef, inView } = useInView({ threshold: 0.2 });
  const { ref: headerRef, inView: headerInView } = useInView({ threshold: 0.5 });

  //todo: remove mock functionality
  const categories = [
    { id: "all", label: "Todos", icon: <Target className="w-4 h-4" /> },
    { id: "ecommerce", label: "Ecommerce", icon: <TrendingUp className="w-4 h-4" /> },
    { id: "startups", label: "Startups", icon: <Users className="w-4 h-4" /> },
    { id: "corporate", label: "Corporativo", icon: <Award className="w-4 h-4" /> },
  ];

  const caseStudies: CaseStudy[] = [
    {
      id: "ecommerce-transformation",
      title: "Transformación Digital de Tienda Local",
      description: "Una tienda familiar de productos artesanales logró expandirse al mercado digital con estrategias de ecommerce personalizadas.",
      results: "300% de aumento en ventas online y expansión a 5 países latinoamericanos.",
      category: "ecommerce",
      tags: ["Ecommerce", "Digital", "Marketing", "ROI"],
      metrics: [
        { label: "Aumento en Ventas", value: "300%", change: "+250%" },
        { label: "Nuevos Mercados", value: "5", change: "+5" },
        { label: "ROI Campaña", value: "450%", change: "+350%" }
      ]
    },
    {
      id: "startup-linkedin-success",
      title: "Startup Tech Consigue $2M en Funding",
      description: "Un founder de startup tecnológica utilizó LinkedIn para conectar con inversionistas clave y cerrar ronda de inversión.",
      results: "$2M en inversión Serie A mediante networking estratégico en LinkedIn.",
      category: "startups",
      tags: ["LinkedIn", "Funding", "Networking", "Startups"],
      metrics: [
        { label: "Inversión Obtenida", value: "$2M", change: "+$2M" },
        { label: "Conexiones Clave", value: "150", change: "+140%" },
        { label: "Tiempo de Cierre", value: "3 meses", change: "-50%" }
      ]
    },
    {
      id: "innovation-workshop",
      title: "Innovación en Empresa Manufacturera",
      description: "Talleres de creatividad transformaron la cultura organizacional de una empresa tradicional, generando 15 nuevas líneas de producto.",
      results: "15 nuevos productos lanzados y 40% de aumento en engagement de empleados.",
      category: "corporate",
      tags: ["Innovación", "Talleres", "Creatividad", "Productos"],
      metrics: [
        { label: "Nuevos Productos", value: "15", change: "+1400%" },
        { label: "Engagement", value: "40%", change: "+35%" },
        { label: "Ideas Generadas", value: "250", change: "+200%" }
      ]
    },
    {
      id: "tech-education-impact",
      title: "Impacto Educativo en Colegios",
      description: "Conferencias sobre tecnología inspiraron a 500+ estudiantes a explorar carreras STEM y emprendimiento.",
      results: "80% de participantes reportó mayor interés en tecnología y emprendimiento.",
      category: "corporate",
      tags: ["Educación", "Tecnología", "Inspiración", "STEM"],
      metrics: [
        { label: "Estudiantes Impactados", value: "500+", change: "+400%" },
        { label: "Interés en STEM", value: "80%", change: "+65%" },
        { label: "Colegios Participantes", value: "12", change: "+10" }
      ]
    }
  ];

  const filteredCaseStudies = activeFilter === "all" 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeFilter);

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    console.log(`Filter changed to: ${filterId}`);
  };

  const handleViewMore = (caseId: string) => {
    onViewMore?.(caseId);
    console.log(`View more clicked for case: ${caseId}`);
  };

  return (
    <section id="case-studies" className="py-24 bg-background" data-testid="section-case-studies">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Award className="w-6 h-6 text-primary" />
            <Badge variant="outline">Casos de Éxito</Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-case-studies-title">
            Resultados que 
            <span className="text-primary"> Hablan por Sí Solos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            No solo hablamos de resultados, los entregamos. Descubre cómo nuestras estrategias 
            de consultoría han transformado negocios y carreras profesionales.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeFilter === category.id ? "default" : "outline"}
              onClick={() => handleFilterChange(category.id)}
              className="gap-2"
              data-testid={`filter-${category.id}`}
            >
              {category.icon}
              {category.label}
            </Button>
          ))}
        </div>

        {/* Animated Tags Display */}
        <div className="mb-12 overflow-hidden relative">
          <div className="flex gap-4 animate-marquee">
            {caseStudies.flatMap(study => study.tags).map((tag, index) => (
              <Badge 
                key={index}
                variant="secondary" 
                className="whitespace-nowrap px-4 py-2 text-sm font-medium hover:scale-105 transition-transform duration-300 animate-pulse-glow"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {filteredCaseStudies.map((study, index) => (
            <Card 
              key={study.id}
              className="group overflow-hidden hover-elevate transition-all duration-300 border-0 shadow-lg"
              data-testid={`card-case-study-${study.id}`}
            >
              <CardContent className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-2 mb-4">
                    {study.tags.slice(0, 2).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    Caso #{index + 1}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {study.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {study.description}
                </p>

                {/* Results */}
                <div className="bg-primary/5 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Resultado Clave
                  </h4>
                  <p className="text-sm font-medium">{study.results}</p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {study.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className="text-2xl font-bold text-primary" data-testid={`metric-value-${metricIndex}`}>
                        {metric.value}
                      </div>
                      <div className="text-xs text-muted-foreground mb-1">
                        {metric.label}
                      </div>
                      <Badge variant="outline" className="text-xs text-emerald-600">
                        {metric.change}
                      </Badge>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  onClick={() => handleViewMore(study.id)}
                  data-testid={`button-view-more-${study.id}`}
                >
                  Ver Caso Completo
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 bg-primary/5 rounded-2xl p-8 md:p-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2" data-testid="stat-projects">150+</div>
            <div className="text-muted-foreground">Proyectos Completados</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2" data-testid="stat-success-rate">98%</div>
            <div className="text-muted-foreground">Tasa de Éxito</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2" data-testid="stat-roi">450%</div>
            <div className="text-muted-foreground">ROI Promedio</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2" data-testid="stat-growth">300%</div>
            <div className="text-muted-foreground">Crecimiento Promedio</div>
          </div>
        </div>
      </div>
    </section>
  );
}