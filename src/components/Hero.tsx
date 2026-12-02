import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-vehicle.jpg";
import logo from "@/assets/blackfield-logo.jpg";
const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Toyota vehicle on Zimbabwean landscape" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          {/* Brand Logo */}
          <div className="mb-6">
            <img src={logo} alt="Blackfield Toyota Genuine Parts" className="h-20 md:h-24 w-auto" />
          </div>

          {/* Main Tagline */}
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
            Our Parts Speak Quality
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Get <span className="text-accent font-semibold">Genuine Toyota</span> Service Kits
          </p>

          {/* Vehicle Models */}
          <div className="flex flex-wrap gap-3 mb-10">
            {["Land Cruiser", "Prado", "Hilux", "Fortuner", "Revo"].map(model => <span key={model} className="px-4 py-2 bg-card/20 backdrop-blur-sm border border-accent/30 rounded-lg text-primary-foreground font-medium">
                {model}
              </span>)}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Button variant="automotive" className="h-10 px-4 text-sm md:h-12 md:px-6 md:text-base lg:h-14 lg:px-10 lg:text-base" onClick={() => {
            const message = "Hello, I'm interested in ordering Toyota genuine parts. Please provide more information.";
            window.open(`https://wa.me/263719634631?text=${encodeURIComponent(message)}`, '_blank');
          }}>
              Order Now
            </Button>
          <Button variant="outline" className="h-10 px-4 text-sm md:h-12 md:px-6 md:text-base lg:h-14 lg:px-10 lg:text-base border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary" onClick={() => scrollToSection("#catalogue")}>
            View Products
          </Button>
          </div>

          {/* Quick Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 text-primary-foreground">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm">12 Boston Close, Highlands, Harare</span>
            </div>
            <div className="flex items-center gap-3 text-primary-foreground">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm">5 Norwich Avenue Eastlea</span>
            </div>
            <a href="tel:+263784729642" className="flex items-center gap-3 text-primary-foreground hover:text-accent transition-colors">
              <Phone className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm">+263 784 729 642</span>
            </a>
            <a href="tel:+263776674726" className="flex items-center gap-3 text-primary-foreground hover:text-accent transition-colors">
              <Phone className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm">+263 776 674 726</span>
            </a>
            <a href="mailto:enquiries@blackfieldtoyota.co.zw" className="flex items-center gap-3 text-primary-foreground hover:text-accent transition-colors">
              <Mail className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm">enquiries@blackfieldtoyota.co.zw</span>
            </a>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;