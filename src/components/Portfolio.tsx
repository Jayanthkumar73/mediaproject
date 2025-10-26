const portfolioItems = [
  {
    title: "Brand Identity",
    category: "Graphic Design",
    // Use picsum.photos seeded images for reliable hotlinking
    image: "https://picsum.photos/seed/branding/800/800",
  },
  {
    title: "Product Launch",
    category: "Video Production",
    image: "https://picsum.photos/seed/video/800/800",
  },
  {
    title: "3D Visualization",
    category: "3D Animation",
    image: "https://picsum.photos/seed/3d/800/800",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "https://picsum.photos/seed/ecommerce/800/800",
  },
  {
    title: "Mobile App",
    category: "App Development",
    image: "https://picsum.photos/seed/mobileapp/800/800",
  },
  {
    title: "Enterprise System",
    category: "ERP Solutions",
    image: "https://picsum.photos/seed/enterprise/800/800",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our latest projects and see how we've helped brands achieve their digital goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl aspect-square cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background image (stock via Unsplash source) */}
              <img
                src={item.image}
                alt={`${item.category} preview`}
                className="absolute inset-0 w-full h-full object-cover block"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  // fallback to local placeholder (public/placeholder.svg)
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.dataset.fallback) {
                    target.dataset.fallback = "true";
                    target.src = "/placeholder.svg";
                  }
                }}
              />

              {/* Dark overlay to keep text readable */}
              <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-all duration-500"></div>

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="text-sm font-medium text-white/90 mb-2 uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 transform group-hover:scale-105 transition-all duration-500">
                  {item.title}
                </h3>
              </div>

              {/* Subtle hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-primary/10"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
