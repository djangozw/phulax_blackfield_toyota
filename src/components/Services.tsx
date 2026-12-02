import { Card } from "@/components/ui/card";
import { CheckCircle2, ShoppingCart, Settings, Wrench } from "lucide-react";
import partsImage from "@/assets/parts-product.jpg";

const Services = () => {
  const features = [
    {
      icon: ShoppingCart,
      title: "Vehicle Parts Retailing",
      description: "Genuine Toyota parts and accessories for all models",
    },
    {
      icon: Settings,
      title: "Suspension Check and Repairs",
      description: "Professional suspension inspection and repair services",
    },
    {
      icon: Wrench,
      title: "Engine Diagnosis and Overhauls",
      description: "Complete engine diagnostics and overhaul services",
    },
    {
      icon: CheckCircle2,
      title: "Vehicle Maintenance Services",
      description: "Comprehensive maintenance for optimal vehicle performance",
    },
  ];

  return (
    <section id="services" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-accent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional automotive solutions for your Toyota vehicle
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 text-center hover:shadow-lg transition-shadow border-2 hover:border-accent/50"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <feature.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Product Showcase */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={partsImage}
              alt="Genuine Toyota Parts"
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-6">
              Complete Service Kits & Parts
            </h3>
            <ul className="space-y-4">
              {[
                "Oil filters and air filters",
                "Brake pads and discs",
                "Suspension components",
                "Engine service kits",
                "Transmission parts",
                "Electrical components",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
