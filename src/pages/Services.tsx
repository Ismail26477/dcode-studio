import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home, Building2, ChefHat, Bed, Store, Sofa, Check, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Home,
    title: "Home Interior",
    subtitle: "Complete Home Transformation",
    description: "Transform your house into a personalized sanctuary that reflects your unique style and enhances your daily living experience.",
    features: [
      "Space Planning & Layout Optimization",
      "Furniture Selection & Placement",
      "Color Consultation & Mood Boards",
      "Lighting Design & Fixtures",
      "Custom Furniture & Millwork",
      "Art & Accessory Curation",
    ],
    price: "Starting from ₹8,00,000",
  },
  {
    icon: Building2,
    title: "Office Interior",
    subtitle: "Productive Workspace Design",
    description: "Create inspiring work environments that boost productivity, foster collaboration, and reflect your brand identity.",
    features: [
      "Ergonomic Workspace Planning",
      "Brand Integration & Identity",
      "Collaborative Space Design",
      "Acoustic Solutions",
      "Reception & Common Areas",
      "Green & Sustainable Elements",
    ],
    price: "Starting from ₹12,00,000",
  },
  {
    icon: ChefHat,
    title: "Modular Kitchen",
    subtitle: "Smart Kitchen Solutions",
    description: "Experience the perfect blend of functionality and aesthetics with our premium modular kitchen designs.",
    features: [
      "Custom Cabinet Design",
      "Premium Hardware & Fittings",
      "Smart Storage Solutions",
      "Appliance Integration",
      "Countertop Selection",
      "Backsplash & Finishes",
    ],
    price: "Starting from ₹3,50,000",
  },
  {
    icon: Bed,
    title: "Bedroom Design",
    subtitle: "Personal Sanctuary Creation",
    description: "Design peaceful retreats that promote relaxation, comfort, and restful sleep for you and your family.",
    features: [
      "Custom Wardrobe Design",
      "Bed & Headboard Selection",
      "Ambient Lighting Design",
      "Window Treatment",
      "Flooring & Carpets",
      "Accent Walls & Textures",
    ],
    price: "Starting from ₹2,50,000",
  },
  {
    icon: Store,
    title: "Commercial Design",
    subtitle: "Impactful Business Spaces",
    description: "Create memorable commercial experiences that enhance brand perception and drive customer engagement.",
    features: [
      "Retail & Showroom Design",
      "Restaurant & Café Interiors",
      "Hotel & Hospitality",
      "Clinic & Healthcare Spaces",
      "Display & Merchandising",
      "Customer Flow Optimization",
    ],
    price: "Starting from ₹15,00,000",
  },
  {
    icon: Sofa,
    title: "Living Room Design",
    subtitle: "Heart of Your Home",
    description: "Design stunning living spaces that become the centerpiece of your home and perfect for entertaining.",
    features: [
      "Seating Arrangement Design",
      "Entertainment Unit Design",
      "Fireplace & Focal Points",
      "Area Rug Selection",
      "Art & Wall Gallery",
      "Indoor Plant Styling",
    ],
    price: "Starting from ₹4,00,000",
  },
];

function ServiceCard({ service, isExpanded, onToggle }: { service: typeof services[0]; isExpanded: boolean; onToggle: () => void }) {
  return (
    <div className="group bg-card border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/30 hover-lift">
      {/* Header */}
      <div
        className="p-6 lg:p-8 cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
              <service.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-xl lg:text-2xl font-serif font-semibold mb-1 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground">{service.subtitle}</p>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
        </div>
        <p className="text-muted-foreground mt-4 line-clamp-2">
          {service.description}
        </p>
      </div>

      {/* Expanded Content */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 lg:px-8 pb-6 lg:pb-8 pt-0">
          <div className="border-t border-border pt-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              What's Included
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-border">
              <div>
                <p className="text-sm text-muted-foreground">Starting Price</p>
                <p className="text-2xl font-serif font-semibold text-primary">{service.price}</p>
              </div>
              <Button variant="hero" asChild>
                <Link to="/contact">
                  Get Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Services = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
              Our Services
            </span>
            <h1 className="text-4xl lg:text-6xl font-serif font-semibold mb-6">
              Transforming Spaces Into Experiences
            </h1>
            <p className="text-lg text-muted-foreground">
              From conceptualization to execution, we offer comprehensive interior design services tailored to your unique needs and preferences.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                isExpanded={expandedIndex === index}
                onToggle={() => setExpandedIndex(expandedIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
              Our Process
            </span>
            <h2 className="text-3xl lg:text-5xl font-serif font-semibold mb-4">
              How We Work
            </h2>
            <p className="text-background/70">
              A streamlined approach that ensures your project is delivered on time and exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: "01", title: "Consultation", desc: "Understanding your vision, needs, and budget" },
              { step: "02", title: "Design Planning", desc: "Creating detailed plans and mood boards" },
              { step: "03", title: "3D Visualization", desc: "Bringing designs to life with realistic renders" },
              { step: "04", title: "Execution", desc: "Expert implementation with quality materials" },
              { step: "05", title: "Handover", desc: "Final walkthrough and complete documentation" },
            ].map((item) => (
              <div key={item.step} className="relative group">
                <div className="p-6 rounded-2xl bg-background/5 border border-background/10 hover:border-primary/50 transition-all duration-300">
                  <span className="text-4xl font-serif font-bold text-primary/50 mb-4 block">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-background/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-semibold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a free consultation with our design experts and take the first step towards your dream interior.
          </p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contact">
              Book Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
