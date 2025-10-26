import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-muted/50 to-secondary/80 dark:bg-gradient-to-b dark:from-background/80 dark:to-background/95 backdrop-blur-md py-16 relative overflow-hidden border-t border-accent/20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden opacity-5 dark:opacity-20">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="h-36 md:h-40 lg:h-36 overflow-visible mb-4">
              <img
                src={logo}
                alt="OpenFlow Media"
                className="h-full w-auto transform scale-[2] hover:scale-[2.05] transition-transform duration-300 cursor-pointer"
                aria-hidden={false}
              />
            </div>
            <p className="text-foreground/90 dark:text-foreground/90 leading-relaxed max-w-md">
              We OPEN doors to your audience. Empowering brands through creative storytelling and digital innovation.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 text-foreground dark:text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-foreground/70 dark:text-foreground/70 hover:text-accent transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-foreground/70 dark:text-foreground/70 hover:text-accent transition-colors duration-300">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-foreground/70 dark:text-foreground/70 hover:text-accent transition-colors duration-300">
                  About
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-foreground/70 dark:text-foreground/70 hover:text-accent transition-colors duration-300">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="text-foreground/70 dark:text-foreground/70 hover:text-accent transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 text-foreground dark:text-foreground">Services</h3>
            <ul className="space-y-3 text-foreground/70 dark:text-foreground/70">
              <li>Graphic Design</li>
              <li>Video Editing</li>
              <li>3D Animation</li>
              <li>Web Development</li>
              <li>App Development</li>
              <li>ERP Solutions</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-foreground/10 dark:border-accent/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-foreground/60 dark:text-foreground/60 text-sm">
              © 2024 OpenFlow Media. All rights reserved.
            </p>
            <p className="text-foreground/60 dark:text-foreground/60 text-sm">
              Your future in the digital world is <span className="text-accent font-semibold">Open.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
