import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleNavigation = (section: string) => {
    scrollToSection(section);
  };

  const handleServiceSelect = (serviceId: string) => {
    console.log(`Service selected: ${serviceId}`);
    // Could open a modal or navigate to service detail
  };

  const handleCaseStudyView = (caseId: string) => {
    console.log(`Case study view: ${caseId}`);
    // Could open a modal or navigate to case study detail
  };

  const handleContactSubmit = (data: any) => {
    console.log(`Contact form submitted:`, data);
    // Would integrate with backend API
  };

  return (
    <div style={{ backgroundColor: 'transparent' }}>
      <Header onNavigate={handleNavigation} />
      
      <main style={{ backgroundColor: 'transparent' }}>
        <Hero 
          onGetStarted={() => scrollToSection("#contact")}
          onWatchVideo={() => console.log("Video play requested")}
        />
        
        <Services onServiceSelect={handleServiceSelect} />
        
        <CaseStudies onViewMore={handleCaseStudyView} />
        
        <Testimonials autoPlay={true} interval={6000} />
        
        <Process onGetStarted={() => scrollToSection("#contact")} />
        
        <Contact onSubmit={handleContactSubmit} />
      </main>
      
      <Footer onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </div>
  );
}