import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home, Building2, ChefHat, Bed, Store } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Home Interior",
    description: "Complete home transformation with personalized designs that reflect your lifestyle.",
  },
  {
    icon: Building2,
    title: "Office Interior",
    description: "Productive and inspiring workspace designs that boost creativity and efficiency.",
  },
  {
    icon: ChefHat,
    title: "Modular Kitchen",
    description: "Smart, functional kitchen solutions with premium finishes and optimal space utilization.",
  },
  {
    icon: Bed,
    title: "Bedroom Design",
    description: "Peaceful sanctuaries designed for comfort, relaxation, and restful sleep.",
  },
  {
    icon: Store,
    title: "Commercial Design",
    description: "Impactful commercial spaces that enhance brand identity and customer experience.",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
            What We Offer
          </span>
          <h2 className="text-3xl lg:text-5xl font-serif font-semibold mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground">
            Comprehensive interior design solutions tailored to transform any space into your dream environment.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500 hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
          {/* CTA Card */}
          <div className="p-8 rounded-2xl gradient-gold flex flex-col items-center justify-center text-center">
            <h3 className="text-xl font-serif font-semibold text-primary-foreground mb-3">
              Ready to Transform Your Space?
            </h3>
            <p className="text-primary-foreground/80 text-sm mb-6">
              Let's discuss your project and bring your vision to life.
            </p>
            <Button variant="hero" asChild>
              <Link to="/contact">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
