import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 border-b border-primary-foreground/10">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-black mb-4">
              <span className="text-primary-foreground">BLACK</span>
              <span className="text-accent">FIELD</span>
            </h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Your trusted partner for genuine Toyota parts in Zimbabwe. Quality, authenticity, and reliability guaranteed.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+263784729642" className="block text-primary-foreground/80 hover:text-accent transition-colors">+263 784 729 642</a>
                  <a href="tel:+263776674726" className="block text-primary-foreground/80 hover:text-accent transition-colors">+263 776 674 726</a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <div>
                  <a href="mailto:enquiries@blackfieldtoyota.co.zw" className="block text-primary-foreground/80 hover:text-accent transition-colors">enquiries@blackfieldtoyota.co.zw</a>
                  <a href="mailto:sales@blackfieldtoyota.co.zw" className="block text-primary-foreground/80 hover:text-accent transition-colors">sales@blackfieldtoyota.co.zw</a>
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-bold text-lg mb-4">Location</h4>
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
              <div className="text-primary-foreground/80">
                <p>12 Boston Close</p>
                <p>Highlands, Harare</p>
                <p>Zimbabwe</p>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-bold text-lg mb-4">Business Hours</h4>
            <div className="flex items-start gap-2 text-sm">
              <Clock className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
              <div className="text-primary-foreground/80">
                <p className="font-medium">Monday - Friday</p>
                <p className="mb-2">8:00 AM - 5:00 PM</p>
                <p className="font-medium">Saturday</p>
                <p>8:00 AM - 1:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 text-center">
          <p className="text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} BLACKFIELD Toyota Genuine Parts. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
