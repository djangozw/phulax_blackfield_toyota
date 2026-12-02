import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, MessageCircle, Search } from "lucide-react";
import headlightsImg from "@/assets/headlights.jpg";
import shockAbsorbersImg from "@/assets/shock-absorbers.jpg";
import steeringRack1Img from "@/assets/steering-rack-1.jpg";
import steeringRack2Img from "@/assets/steering-rack-2.jpg";
import turbochargerImg from "@/assets/turbocharger.jpg";
import alternatorImg from "@/assets/alternator.jpg";
import fuelInjectorsImg from "@/assets/fuel-injectors.jpg";
import fuelInjectorSingleImg from "@/assets/fuel-injector-single.jpg";
import clutchDiscImg from "@/assets/clutch-disc.jpg";
import tailLightsImg from "@/assets/tail-lights.jpg";
import brakeSystemKitImg from "@/assets/brake-system-kit.jpg";
import brakeShoesImg from "@/assets/brake-shoes.jpg";

const Catalogue = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Lighting", "Suspension", "Steering", "Engine", "Electrical", "Fuel System", "Transmission", "Braking"];

  const products = [
    {
      id: 1,
      name: "Headlights & Lighting Systems",
      description: "Genuine Toyota headlight assemblies for all models. OEM quality with perfect fit and finish.",
      image: headlightsImg,
      category: "Lighting",
    },
    {
      id: 2,
      name: "Shock Absorbers",
      description: "High-performance shock absorbers for superior ride quality and vehicle stability.",
      image: shockAbsorbersImg,
      category: "Suspension",
    },
    {
      id: 3,
      name: "Steering Rack Assembly",
      description: "Complete steering rack assemblies. Precision engineered for responsive steering control.",
      image: steeringRack1Img,
      category: "Steering",
    },
    {
      id: 4,
      name: "Power Steering Gear",
      description: "OEM power steering components in original Toyota packaging. Guaranteed authenticity.",
      image: steeringRack2Img,
      category: "Steering",
    },
    {
      id: 5,
      name: "Turbocharger Assembly",
      description: "Genuine turbocharger units for enhanced engine performance and fuel efficiency.",
      image: turbochargerImg,
      category: "Engine",
    },
    {
      id: 6,
      name: "Alternator",
      description: "High-output alternators for reliable electrical system performance. OEM quality guaranteed.",
      image: alternatorImg,
      category: "Electrical",
    },
    {
      id: 7,
      name: "Fuel Injector Assembly",
      description: "Precision fuel injectors for optimal engine performance and fuel efficiency. Complete sets available.",
      image: fuelInjectorsImg,
      category: "Fuel System",
    },
    {
      id: 8,
      name: "Fuel Injector",
      description: "Individual OEM fuel injectors in genuine Toyota packaging. Perfect match for all Toyota models.",
      image: fuelInjectorSingleImg,
      category: "Fuel System",
    },
    {
      id: 9,
      name: "Clutch Disc Assembly",
      description: "Premium clutch disc kits for smooth engagement and long-lasting performance.",
      image: clutchDiscImg,
      category: "Transmission",
    },
    {
      id: 10,
      name: "Tail Lights Collection",
      description: "Complete range of genuine tail lights for various Toyota models. OEM quality with perfect fit.",
      image: tailLightsImg,
      category: "Lighting",
    },
    {
      id: 11,
      name: "Brake System Kit",
      description: "Complete brake system components including disc rotors, brake pads, bearings, and ball joints. Premium quality for safe braking.",
      image: brakeSystemKitImg,
      category: "Braking",
    },
    {
      id: 12,
      name: "Brake Shoes",
      description: "Genuine Toyota brake shoes in original packaging. High-quality friction material for reliable stopping power.",
      image: brakeShoesImg,
      category: "Braking",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="catalogue" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Product Catalogue
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Browse our extensive range of genuine Toyota parts. All products are OEM quality and come with manufacturer warranty.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search parts by name, description, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-10 overflow-x-auto">
          <div className="flex gap-2 justify-center flex-wrap min-w-max px-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "automotive" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className="whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
            {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 group border-2 hover:border-accent/30">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full shadow-lg">
                    {product.category}
                  </span>
                </div>
              </div>
              <CardHeader className="space-y-3">
                <CardTitle className="text-lg font-bold leading-tight">{product.name}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">{product.description}</CardDescription>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-2"
                  onClick={() => {
                    const message = `Hello, I'm interested in ${product.name}. Please share availability and pricing.`;
                    window.open(`https://wa.me/263719634631?text=${encodeURIComponent(message)}`, '_blank');
                  }}
                >
                  Enquire Now
                </Button>
              </CardHeader>
            </Card>
          ))}
        </div>
        ) : (
          <div className="text-center py-16 mb-16">
            <p className="text-muted-foreground text-lg mb-4">No products found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        <div className="bg-gradient-to-br from-secondary to-secondary/50 rounded-2xl p-10 md:p-12 text-center shadow-xl border border-border">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Can't Find What You're Looking For?
          </h3>
          <p className="text-muted-foreground mb-8 text-base md:text-lg max-w-2xl mx-auto">
            We stock thousands of genuine Toyota parts. Contact us for pricing, availability, and expert assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="automotive" 
              className="h-10 px-4 text-sm md:h-12 md:px-6 md:text-base lg:h-14 lg:px-10 lg:text-base w-full sm:w-auto"
              onClick={() => window.location.href = 'tel:+263784729642'}
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5" />
              Call Us
            </Button>
            <Button 
              variant="outline" 
              className="h-10 px-4 text-sm md:h-12 md:px-6 md:text-base lg:h-14 lg:px-10 lg:text-base w-full sm:w-auto"
              onClick={() => window.open('https://wa.me/263719634631', '_blank')}
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Catalogue;
