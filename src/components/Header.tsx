import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 animate-fade-in-down">
            {/* keep the container footprint the same, but scale the image visually so layout doesn't shift */}
            <div className="h-40 md:h-24 lg:h-28 overflow-visible">
              <img
                src={logo}
                alt="OpenFlow Media"
                // default scaled to appear larger (same as previous hover)
                className="h-full w-auto transform scale-[2] hover:scale-[2.05] transition-transform duration-300 cursor-pointer"
                onClick={() => scrollToSection("home")}
              />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8 animate-fade-in-down" style={{ animationDelay: "0.2s" }}>
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-accent transition-all duration-300 font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground hover:text-accent transition-all duration-300 font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-accent transition-all duration-300 font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-foreground hover:text-accent transition-all duration-300 font-medium"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-accent transition-all duration-300 font-medium"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center gap-4 animate-fade-in-down" style={{ animationDelay: "0.4s" }}>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-2 rounded-full 
                       shadow-lg hover:shadow-[0_0_30px_rgba(42,196,182,0.5)] transition-all duration-500
                       hover:scale-105 transform"
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
