import { Target, Eye, Heart } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">OpenFlow Media</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We are a team of passionate creators and innovators dedicated to transforming your digital vision into reality.
              Our mission is to open doors to your audience through compelling storytelling and cutting-edge technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="glass-strong rounded-3xl p-8 text-center hover:scale-105 transition-all duration-500 animate-fade-in-up">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-lg">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower brands with innovative digital solutions that drive engagement and growth in an ever-evolving digital landscape.
              </p>
            </div>

            <div
              className="glass-strong rounded-3xl p-8 text-center hover:scale-105 transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading creative agency that opens new possibilities for businesses to connect with their audiences meaningfully.
              </p>
            </div>

            <div
              className="glass-strong rounded-3xl p-8 text-center hover:scale-105 transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Values</h3>
              <p className="text-muted-foreground leading-relaxed">
                Creativity, Innovation, Excellence, and Client Success drive everything we do. We believe in opening doors, not closing them.
              </p>
            </div>
          </div>

          <div
            className="glass-strong rounded-3xl p-12 text-center animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <blockquote className="text-2xl md:text-3xl font-light italic text-foreground mb-6">
              "We OPEN doors to your audience"
            </blockquote>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              At OpenFlow Media, we believe that every brand has a unique story waiting to be told. Our approach combines
              artistic vision with strategic thinking to create digital experiences that resonate, engage, and inspire action.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
