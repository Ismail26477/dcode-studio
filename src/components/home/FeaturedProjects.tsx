import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import portfolioLiving from "@/assets/portfolio-living.jpg";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioBedroom from "@/assets/portfolio-bedroom.jpg";

const projects = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    category: "Living Room",
    image: portfolioLiving,
  },
  {
    id: 2,
    title: "Contemporary Kitchen",
    category: "Kitchen",
    image: portfolioKitchen,
  },
  {
    id: 3,
    title: "Serene Master Bedroom",
    category: "Bedroom",
    image: portfolioBedroom,
  },
];

export function FeaturedProjects() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
              Our Portfolio
            </span>
            <h2 className="text-3xl lg:text-5xl font-serif font-semibold">
              Featured Projects
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link to="/portfolio">
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to="/portfolio"
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs font-medium text-primary uppercase tracking-wider mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-xl lg:text-2xl font-serif font-semibold text-background group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
