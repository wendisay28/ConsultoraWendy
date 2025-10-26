import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import heroVideoPlaceholder from "@assets/generated_images/Professional_consultant_presenting_workshop_0b66815f.png";

interface HeroProps {
  onGetStarted?: () => void;
  onWatchVideo?: () => void;
}

export default function Hero({ onGetStarted, onWatchVideo }: HeroProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref: heroRef, inView } = useInView({ threshold: 0.3 });

  // Mock client avatars data
  const clientAvatars = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format",
    "https://images.unsplash.com/photo-1494790108755-2616b2e0beb0?w=64&h=64&fit=crop&crop=face&auto=format",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face&auto=format",
  ];

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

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
    <section 
      ref={heroRef}
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent" 
      data-testid="section-hero"
      style={{
        backgroundColor: 'transparent',
        backgroundImage: 'none'
      }}
    >
      {/* Floating Background Elements - Ajustados para ser más sutiles */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-xl animate-float"
          style={{
            transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 5}px)`,
            backgroundColor: 'rgba(0, 0, 0, 0.05)'
          }}
        />
        <div 
          className="absolute top-40 right-20 w-24 h-24 bg-accent/5 rounded-full blur-xl animate-float-delayed"
          style={{
            transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * 8}px)`,
            backgroundColor: 'rgba(0, 0, 0, 0.03)'
          }}
        />
        <div 
          className="absolute bottom-32 left-1/4 w-40 h-40 rounded-full blur-xl animate-float-slow"
          style={{
            transform: `translate(${mousePosition.x * 8}px, ${mousePosition.y * -12}px)`,
            backgroundColor: 'rgba(0, 0, 0, 0.02)'
          }}
        />
      </div>

      {/* Video Background with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${mousePosition.y * 20}px) scale(1.1)`
        }}
      >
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
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-accent/10 animate-pulse opacity-50"></div>
        </div>
      </div>

      {/* Content with Staggered Animations */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 ${
            inView ? 'animate-slide-up' : ''
          }`}>
            Potencia Tu Negocio con
            <span className="animate-gradient-text block mt-2"> 
              Estrategias Innovadoras
            </span>
          </h1>
          
          <p className={`text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed ${
            inView ? 'animate-slide-up-delayed' : ''
          }`}>
            Wendy Nieto impulsa empresas hacia el éxito con consultoría especializada en ecommerce, 
            estrategias de LinkedIn para startups, y talleres de innovación empresarial respaldados por 
            resultados comprobados.
          </p>

          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 ${
            inView ? 'animate-scale-in' : ''
          }`} style={{ animationDelay: '0.6s' }}>
            <Button 
              size="lg" 
              className="text-lg px-8 py-3 bg-primary hover:bg-primary/90 animate-pulse-glow hover:scale-105 transition-transform duration-300"
              onClick={handleGetStarted}
              data-testid="button-get-started"
            >
              Comenzar Ahora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3 bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white/30 text-white hover:scale-105 transition-all duration-300"
              onClick={handleWatchVideo}
              data-testid="button-watch-video"
            >
              <Play className="mr-2 h-5 w-5" />
              Ver Video
            </Button>
          </div>

          {/* Social Proof with Animations */}
          <div className={`flex flex-col sm:flex-row items-center justify-center gap-8 ${
            inView ? 'animate-slide-up' : ''
          }`} style={{ animationDelay: '0.8s' }}>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {clientAvatars.map((avatar, index) => (
                  <img 
                    key={index}
                    src={avatar} 
                    alt={`Cliente ${index + 1}`}
                    className="w-12 h-12 rounded-full border-2 border-white object-cover stagger-item animate-scale-in hover:scale-110 transition-transform duration-300"
                    data-testid={`client-avatar-${index}`}
                    style={{
                      transform: `translateY(${Math.sin(Date.now() / 1000 + index) * 5}px)`
                    }}
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
                <p className="text-sm text-gray-200" data-testid="text-reviews">
                  <span className="font-semibold animate-gradient-text">150+</span> Clientes Satisfechos
                </p>
              </div>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-2xl font-bold text-emerald-400 animate-pulse-glow" data-testid="text-success-rate">98%</p>
              <p className="text-sm text-gray-200">Tasa de Éxito</p>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center hover:border-primary transition-colors duration-300">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>

        {/* Floating Action Elements */}
        <div className="absolute top-1/4 right-8 hidden lg:block">
          <div className="animate-float">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer">
              <Play className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}