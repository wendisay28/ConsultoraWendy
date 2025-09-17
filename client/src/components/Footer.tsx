import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Instagram,
  ArrowUp,
  Heart
} from "lucide-react";

interface FooterProps {
  onScrollToTop?: () => void;
}

export default function Footer({ onScrollToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const services = [
    "Consultoría Ecommerce",
    "Estrategias LinkedIn",
    "Talleres de Creatividad",
    "Conferencias Tecnológicas"
  ];

  const resources = [
    "Casos de Éxito",
    "Blog",
    "Recursos Gratuitos",
    "Testimonios"
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onScrollToTop?.();
    console.log("Scroll to top clicked");
  };

  const handleNavigation = (section: string) => {
    console.log(`Footer navigation to: ${section}`);
  };

  const handleSocialClick = (platform: string) => {
    console.log(`Social media click: ${platform}`);
  };

  return (
    <footer className="bg-card border-t" data-testid="footer-main">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">WN</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Wendy Nieto</h3>
                <p className="text-muted-foreground text-sm">Consultoría Empresarial</p>
              </div>
            </div>
            
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Especialista en transformación digital, estrategias de ecommerce y desarrollo empresarial. 
              Ayudo a empresas y emprendedores a alcanzar su máximo potencial.
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>wendy@consultoria.com</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+57 300 123 4567</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Bogotá, Colombia</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-bold text-lg mb-6">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleNavigation(service)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm text-left"
                    data-testid={`footer-service-${service.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-bold text-lg mb-6">Recursos</h4>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource}>
                  <button
                    onClick={() => handleNavigation(resource)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm text-left"
                    data-testid={`footer-resource-${resource.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    {resource}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-bold text-lg mb-6">Conéctate</h4>
            <div className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Sígueme en redes sociales para contenido exclusivo sobre estrategia empresarial.
              </p>
              
              <div className="flex gap-3">
                <Button 
                  size="icon" 
                  variant="outline"
                  onClick={() => handleSocialClick("LinkedIn")}
                  data-testid="social-linkedin"
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline"
                  onClick={() => handleSocialClick("Twitter")}
                  data-testid="social-twitter"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="outline"
                  onClick={() => handleSocialClick("Instagram")}
                  data-testid="social-instagram"
                >
                  <Instagram className="w-4 h-4" />
                </Button>
              </div>

              <div className="pt-4">
                <Badge variant="outline" className="mb-3">
                  Consulta Gratuita
                </Badge>
                <p className="text-xs text-muted-foreground mb-3">
                  ¿Listo para hacer crecer tu negocio?
                </p>
                <Button 
                  size="sm" 
                  onClick={() => handleNavigation("contact")}
                  data-testid="footer-cta-consultation"
                >
                  Agenda Ahora
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Credentials/Certifications */}
        <div className="border-t py-8">
          <div className="text-center mb-6">
            <h4 className="font-semibold mb-4">Credenciales y Especialidades</h4>
            <div className="flex flex-wrap justify-center gap-3">
              <Badge variant="secondary">Administradora de Empresas</Badge>
              <Badge variant="secondary">Programadora Full-Stack</Badge>
              <Badge variant="secondary">Especialista en Gestión Cultural</Badge>
              <Badge variant="secondary">Experta en Negociación</Badge>
              <Badge variant="secondary">Consultora Creativa</Badge>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>© {currentYear} Wendy Nieto. Todos los derechos reservados.</span>
            <span className="hidden md:block">|</span>
            <button
              onClick={() => handleNavigation("privacy")}
              className="hover:text-primary transition-colors"
              data-testid="footer-privacy"
            >
              Política de Privacidad
            </button>
            <span className="hidden md:block">|</span>
            <button
              onClick={() => handleNavigation("terms")}
              className="hover:text-primary transition-colors"
              data-testid="footer-terms"
            >
              Términos de Servicio
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>para emprendedores</span>
            </div>
            
            <Button 
              size="icon" 
              variant="outline"
              onClick={handleScrollToTop}
              data-testid="button-scroll-to-top"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}