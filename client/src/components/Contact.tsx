import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Send, 
  CheckCircle,
  Clock,
  MessageCircle,
  Award,
  AlertCircle
} from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

interface ContactProps {
  onSubmit?: (data: ContactFormData) => void;
}

export default function Contact({ onSubmit }: ContactProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    service: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    "Consultoría Ecommerce",
    "Estrategias LinkedIn",
    "Talleres de Creatividad",
    "Conferencias Tecnológicas",
    "Consultoría Personalizada"
  ];

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    console.log(`Form field ${field} updated:`, value);
  };

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await apiRequest("/api/consultations", {
        method: "POST",
        body: formData,
      });

      if (response.success) {
        setIsSubmitted(true);
        onSubmit?.(formData);
        toast({
          title: "¡Consulta enviada!",
          description: "Te contactaré en menos de 24 horas.",
        });
        console.log("Contact form submitted successfully:", formData);
      } else {
        throw new Error(response.message || "Error al enviar consulta");
      }
    } catch (error: any) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Error al enviar consulta",
        description: error.message || "Intenta nuevamente en unos minutos.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      email: "",
      company: "",
      service: "",
      message: ""
    });
    console.log("Form reset");
  };

  return (
    <section id="contact" className="py-24 bg-muted/30" data-testid="section-contact">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MessageCircle className="w-6 h-6 text-primary" />
            <Badge variant="outline">Contacto</Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-contact-title">
            Comencemos Tu 
            <span className="text-primary"> Transformación</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Agenda una consulta gratuita de 30 minutos y descubre cómo podemos 
            potenciar tu negocio con estrategias personalizadas.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-primary" />
                  Consulta Gratuita
                </CardTitle>
                <p className="text-muted-foreground">
                  Completa el formulario y te contactaré en menos de 24 horas.
                </p>
              </CardHeader>

              <CardContent>
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm font-medium">
                          Nombre Completo *
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          placeholder="Tu nombre completo"
                          required
                          data-testid="input-name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email Corporativo *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="tu@empresa.com"
                          required
                          data-testid="input-email"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-medium">
                          Empresa
                        </Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                          placeholder="Nombre de tu empresa"
                          data-testid="input-company"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service" className="text-sm font-medium">
                          Servicio de Interés *
                        </Label>
                        <select
                          id="service"
                          value={formData.service}
                          onChange={(e) => handleInputChange("service", e.target.value)}
                          required
                          className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                          data-testid="select-service"
                        >
                          <option value="">Selecciona un servicio</option>
                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium">
                        Cuéntame sobre tu desafío *
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Describe brevemente tu situación actual, objetivos y cómo crees que puedo ayudarte..."
                        rows={5}
                        required
                        data-testid="textarea-message"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={isSubmitting}
                      data-testid="button-submit-contact"
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="mr-2 w-4 h-4 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 w-4 h-4" />
                          Agendar Consulta Gratuita
                        </>
                      )}
                    </Button>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-4 text-emerald-600">
                      ¡Mensaje Enviado con Éxito!
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Gracias por tu interés. Te contactaré en las próximas 24 horas 
                      para agendar nuestra consulta gratuita.
                    </p>
                    <Button onClick={handleReset} variant="outline" data-testid="button-send-another">
                      Enviar Otro Mensaje
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Info & Benefits */}
          <div className="space-y-8">
            {/* Contact Information */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl">Información de Contacto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-muted-foreground">wendy@consultoria.com</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="font-medium">WhatsApp</div>
                    <div className="text-sm text-muted-foreground">+57 300 123 4567</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <div className="font-medium">Ubicación</div>
                    <div className="text-sm text-muted-foreground">
                      Bogotá, Colombia<br />
                      <span className="text-xs">(Consultas virtuales disponibles)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Consultation Benefits */}
            <Card className="shadow-lg border-0 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Qué Incluye Tu Consulta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Análisis Inicial Gratuito</div>
                    <div className="text-muted-foreground">Evaluación de tu situación actual</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Estrategia Personalizada</div>
                    <div className="text-muted-foreground">Plan de acción específico para tu negocio</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Propuesta de Valor</div>
                    <div className="text-muted-foreground">Cómo podemos ayudarte a crecer</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-sm">
                    <div className="font-medium">Sin Compromiso</div>
                    <div className="text-muted-foreground">Conoce nuestro enfoque sin presión</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Response Time */}
            <Card className="shadow-lg border-0">
              <CardContent className="pt-6">
                <div className="text-center">
                  <Clock className="w-12 h-12 text-primary mx-auto mb-3" />
                  <div className="font-bold text-lg">Respuesta Garantizada</div>
                  <div className="text-2xl font-bold text-primary">&lt; 24 horas</div>
                  <div className="text-sm text-muted-foreground mt-2">
                    Te contacto personalmente en menos de un día hábil
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}