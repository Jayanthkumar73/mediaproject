import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToPortfolio = () => {
    const element = document.getElementById("portfolio");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-secondary/70 to-background/95"></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float-slow"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white animate-fade-in-up leading-tight">
            Your future in the digital world is{" "}
            <span className="relative inline-block">
              <span className="gradient-text animate-glow-pulse">Open.</span>
              <span className="absolute inset-0 blur-xl gradient-text opacity-50 animate-glow-pulse"></span>
            </span>
          </h1>

          <p
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto animate-fade-in-up font-light"
            style={{ animationDelay: "0.2s" }}
          >
            Empowering brands through creative storytelling and digital innovation
          </p>

          <div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white font-bold px-10 py-6 text-lg rounded-full
                       shadow-[0_0_40px_rgba(42,196,182,0.4)] hover:shadow-[0_0_60px_rgba(42,196,182,0.6)]
                       transition-all duration-500 hover:scale-110 transform hover:-translate-y-1"
            >
              Get a Quote
            </Button>
            <Button
              onClick={scrollToPortfolio}
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold px-10 py-6 text-lg rounded-full
                       hover:bg-white/20 hover:border-white/50 transition-all duration-500 hover:scale-110 transform hover:-translate-y-1"
            >
              View Our Work
            </Button>
          </div>

          {/* Service Tags */}
          <div
            className="flex flex-wrap justify-center gap-4 mt-12 animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            {["Graphic Design", "Video Editing", "3D Animation", "Web Development", "App Development", "ERP Solutions"].map(
              (service, index) => (
                <span
                  key={service}
                  className="glass px-6 py-3 rounded-full text-white font-medium text-sm hover:glass-strong
                           transition-all duration-500 hover:scale-105 transform cursor-default"
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  {service}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
