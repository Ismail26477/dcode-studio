import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import portfolioLiving from "@/assets/portfolio-living.jpg";
import portfolioKitchen from "@/assets/portfolio-kitchen.jpg";
import portfolioBedroom from "@/assets/portfolio-bedroom.jpg";
import portfolioOffice from "@/assets/portfolio-office.jpg";
import heroImage from "@/assets/hero-living-room.jpg";

const categories = ["All", "Living Room", "Bedroom", "Kitchen", "Office"];

const projects = [
  {
    id: 1,
    title: "Modern Minimalist Living",
    category: "Living Room",
    location: "Mumbai, Maharashtra",
    image: portfolioLiving,
  },
  {
    id: 2,
    title: "Contemporary Kitchen Design",
    category: "Kitchen",
    location: "Pune, Maharashtra",
    image: portfolioKitchen,
  },
  {
    id: 3,
    title: "Serene Master Bedroom",
    category: "Bedroom",
    location: "Bangalore, Karnataka",
    image: portfolioBedroom,
  },
  {
    id: 4,
    title: "Executive Home Office",
    category: "Office",
    location: "Delhi NCR",
    image: portfolioOffice,
  },
  {
    id: 5,
    title: "Luxury Villa Interior",
    category: "Living Room",
    location: "Goa",
    image: heroImage,
  },
  {
    id: 6,
    title: "Cozy Reading Nook",
    category: "Bedroom",
    location: "Hyderabad, Telangana",
    image: portfolioBedroom,
  },
  {
    id: 7,
    title: "Chef's Dream Kitchen",
    category: "Kitchen",
    location: "Chennai, Tamil Nadu",
    image: portfolioKitchen,
  },
  {
    id: 8,
    title: "Open Concept Living",
    category: "Living Room",
    location: "Kolkata, West Bengal",
    image: portfolioLiving,
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
              Our Portfolio
            </span>
            <h1 className="text-4xl lg:text-6xl font-serif font-semibold mb-6">
              Inspiring Interiors, Crafted with Passion
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our collection of thoughtfully designed spaces that showcase our commitment to excellence and attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-border sticky top-16 lg:top-20 bg-background/95 backdrop-blur-xl z-30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "hero" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className="flex-shrink-0"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-xs font-medium text-primary uppercase tracking-wider mb-1 block">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-serif font-semibold text-background">
                      {project.title}
                    </h3>
                    <p className="text-sm text-background/70">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-xl flex items-center justify-center">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-background/10 flex items-center justify-center text-background hover:bg-background/20 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 lg:left-8 w-12 h-12 rounded-full bg-background/10 flex items-center justify-center text-background hover:bg-background/20 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 lg:right-8 w-12 h-12 rounded-full bg-background/10 flex items-center justify-center text-background hover:bg-background/20 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl mx-auto px-4">
            <img
              src={filteredProjects[currentIndex].image}
              alt={filteredProjects[currentIndex].title}
              className="max-h-[80vh] w-auto mx-auto rounded-2xl"
            />
            <div className="text-center mt-6">
              <h3 className="text-2xl font-serif font-semibold text-background">
                {filteredProjects[currentIndex].title}
              </h3>
              <p className="text-background/70">
                {filteredProjects[currentIndex].category} • {filteredProjects[currentIndex].location}
              </p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Portfolio;
