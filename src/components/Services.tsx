import { Palette, Video, Box, Code, Smartphone, Database } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Stunning visuals that capture your brand essence and communicate your message effectively.",
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "Professional video production that tells your story with cinematic quality and impact.",
  },
  {
    icon: Box,
    title: "3D Animation",
    description: "Immersive 3D experiences that bring your ideas to life with cutting-edge technology.",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Modern, responsive websites built with the latest technologies and best practices.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
  },
  {
    icon: Database,
    title: "ERP Solutions",
    description: "Comprehensive enterprise systems that streamline your business operations and growth.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive creative and technical solutions to elevate your digital presence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group glass-strong rounded-3xl p-8 transition-all duration-500 cursor-pointer animate-scale-in
                         hover:shadow-[0_0_40px_rgba(42,196,182,0.3)] dark:hover:shadow-[0_0_60px_rgba(42,196,182,0.4)]
                         card-3d"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-6
                           group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg
                           dark:shadow-[0_0_30px_rgba(42,196,182,0.3)]"
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
