import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";

const Contact = () => {
  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+263 784 729 642", "+263 776 674 726"],
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: ["+263 719 634 631", "+263 776 674 726"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["enquiries@blackfieldtoyota.co.zw", "sales@blackfieldtoyota.co.zw"],
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["12 Boston Close", "Highlands, Harare", "Zimbabwe"],
    },
  ];

  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Contact us for all your Toyota parts needs
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactDetails.map((contact, index) => (
            <Card key={index} className="p-8 text-center hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <contact.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{contact.title}</h3>
              <div className="space-y-2">
                {contact.details.map((detail, idx) => {
                  if (contact.title === "WhatsApp") {
                    const whatsappNumber = detail.replace(/\s/g, '').replace(/\+/g, '');
                    return (
                      <a
                        key={idx}
                        href={`https://wa.me/${whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-muted-foreground hover:text-accent transition-colors"
                      >
                        {detail}
                      </a>
                    );
                  } else if (contact.title === "Call Us") {
                    return (
                      <a
                        key={idx}
                        href={`tel:${detail.replace(/\s/g, '')}`}
                        className="block text-muted-foreground hover:text-accent transition-colors"
                      >
                        {detail}
                      </a>
                    );
                  } else if (contact.title === "Email Us") {
                    return (
                      <a
                        key={idx}
                        href={`mailto:${detail}`}
                        className="block text-muted-foreground hover:text-accent transition-colors"
                      >
                        {detail}
                      </a>
                    );
                  } else {
                    return (
                      <p key={idx} className="text-muted-foreground">
                        {detail}
                      </p>
                    );
                  }
                })}
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <Card className="p-12 bg-gradient-to-r from-primary to-primary/80 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Order?
          </h3>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            We offer delivery services across Zimbabwe. Contact us today for quality Toyota parts.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button 
              variant="automotive" 
              className="h-10 px-4 text-sm md:h-12 md:px-6 md:text-base lg:h-14 lg:px-10 lg:text-base"
              onClick={() => window.location.href = 'tel:+263784729642'}
            >
              <Phone className="mr-2 w-4 h-4 md:w-5 md:h-5" />
              Call Now
            </Button>
            <Button
              variant="outline"
              className="h-10 px-4 text-sm md:h-12 md:px-6 md:text-base lg:h-14 lg:px-10 lg:text-base border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={() => window.location.href = 'mailto:enquiries@blackfieldtoyota.co.zw'}
            >
              <Mail className="mr-2 w-4 h-4 md:w-5 md:h-5" />
              Email Us
            </Button>
          </div>

          {/* Social Media */}
          <div className="flex justify-center gap-6">
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 text-primary-foreground" />
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-primary-foreground" />
            </a>
            <a
              href="#"
              className="w-12 h-12 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-6 h-6 text-primary-foreground" />
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
