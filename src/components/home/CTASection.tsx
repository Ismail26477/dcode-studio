import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-gold p-10 lg:p-20 text-center">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-background/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-background/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-serif font-semibold text-primary-foreground mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-lg lg:text-xl text-primary-foreground/80 mb-10">
              Book a free consultation with our design experts and take the first step towards your dream interior.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="hero"
                size="xl"
                className="bg-background text-foreground hover:bg-background/90"
                asChild
              >
                <Link to="/contact">
                  Book Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="hero-outline"
                size="xl"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground"
                asChild
              >
                <a href="tel:+919876543210">
                  Call +91 98765 43210
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
