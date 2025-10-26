import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const to = "openflowmediaworks@gmail.com";
    const subject = `Website contact from ${name || email || "visitor"}`;
    const body = `${message}\n\nFrom: ${name}\nEmail: ${email}`;

    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // open user's email client
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to open new doors for your brand? Let's start a conversation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="glass-strong rounded-3xl p-8 md:p-12 animate-fade-in-up">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white/5 border-white/10 focus:border-accent transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-white/10 focus:border-accent transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea
                  placeholder="Tell us about your project..."
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-white/5 border-white/10 focus:border-accent transition-all duration-300 resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-6 rounded-full
                         shadow-lg hover:shadow-[0_0_30px_rgba(42,196,182,0.4)] transition-all duration-500
                         hover:scale-105 transform"
              >
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="glass-strong rounded-3xl p-8 card-3d transition-all duration-500
                          hover:shadow-[0_0_30px_rgba(42,196,182,0.2)] dark:hover:shadow-[0_0_50px_rgba(42,196,182,0.3)]">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0
                              shadow-lg dark:shadow-[0_0_20px_rgba(42,196,182,0.3)]">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Email</h3>
                  <p className="text-muted-foreground">openflowmediaworks@gmail.com</p>
                  <p className="text-muted-foreground">openflowmediaworks@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="glass-strong rounded-3xl p-8 card-3d transition-all duration-500
                          hover:shadow-[0_0_30px_rgba(34,82,155,0.2)] dark:hover:shadow-[0_0_50px_rgba(34,82,155,0.3)]">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0
                              shadow-lg dark:shadow-[0_0_20px_rgba(34,82,155,0.3)]">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Phone</h3>
                  <p className="text-muted-foreground">+91 9492807863</p>
                  <p className="text-muted-foreground">Mon-Fri 9am-6pm</p>
                </div>
              </div>
            </div>

            <div className="glass-strong rounded-3xl p-8 card-3d transition-all duration-500
                          hover:shadow-[0_0_30px_rgba(42,196,182,0.2)] dark:hover:shadow-[0_0_50px_rgba(42,196,182,0.3)]">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0
                              shadow-lg dark:shadow-[0_0_20px_rgba(42,196,182,0.3)]">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Location</h3>
                  <p className="text-muted-foreground">SRM university,AP</p>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
