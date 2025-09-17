import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import heroVideoPlaceholder from "@assets/generated_images/Professional_consultant_presenting_workshop_0b66815f.png";

interface HeroProps {
  onGetStarted?: () => void;
  onWatchVideo?: () => void;
}

export default function Hero({ onGetStarted, onWatchVideo }: HeroProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Mock client avatars data
  const clientAvatars = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format",
    "https://images.unsplash.com/photo-1494790108755-2616b2e0beb0?w=64&h=64&fit=crop&crop=face&auto=format",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face&auto=format",
  ];

  const handleGetStarted = () => {
    onGetStarted?.();
    console.log("Get Started clicked");
  };

  const handleWatchVideo = () => {
    setIsVideoPlaying(!isVideoPlaying);
    onWatchVideo?.();
    console.log("Watch Video clicked");
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {isVideoPlaying ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            onError={() => setIsVideoPlaying(false)}
          >
            <source src="/placeholder-business-video.mp4" type="video/mp4" />
          </video>
        ) : (
          <img 
            src={heroVideoPlaceholder} 
            alt="Professional business consulting"
            className="w-full h-full object-cover"
          />
        )}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Potencia Tu Negocio con
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400"> Estrategias Innovadoras</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            Wendy Nieto impulsa empresas hacia el éxito con consultoría especializada en ecommerce, 
            estrategias de LinkedIn para startups, y talleres de innovación empresarial respaldados por 
            resultados comprobados.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="text-lg px-8 py-3 bg-primary hover:bg-primary/90"
              onClick={handleGetStarted}
              data-testid="button-get-started"
            >
              Comenzar Ahora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3 bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white/30 text-white"
              onClick={handleWatchVideo}
              data-testid="button-watch-video"
            >
              <Play className="mr-2 h-5 w-5" />
              Ver Video
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {clientAvatars.map((avatar, index) => (
                  <img 
                    key={index}
                    src={avatar} 
                    alt={`Cliente ${index + 1}`}
                    className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    data-testid={`client-avatar-${index}`}
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-200" data-testid="text-reviews">
                  <span className="font-semibold">150+</span> Clientes Satisfechos
                </p>
              </div>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-2xl font-bold text-emerald-400" data-testid="text-success-rate">98%</p>
              <p className="text-sm text-gray-200">Tasa de Éxito</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}