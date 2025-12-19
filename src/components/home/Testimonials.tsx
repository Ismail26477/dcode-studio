import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Homeowner, Mumbai",
    content: "Dcode Studio transformed our apartment into a stunning modern space. Their attention to detail and understanding of our needs was exceptional. Highly recommended!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "CEO, Tech Startup",
    content: "Our new office space has significantly improved team productivity and morale. The design perfectly balances aesthetics with functionality.",
    rating: 5,
  },
  {
    id: 3,
    name: "Anita Desai",
    role: "Restaurant Owner",
    content: "The commercial design they created for our restaurant has been receiving compliments from every guest. It perfectly captures our brand essence.",
    rating: 5,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-32 bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side */}
          <div>
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
              Testimonials
            </span>
            <h2 className="text-3xl lg:text-5xl font-serif font-semibold mb-6">
              What Our Clients Say
            </h2>
            <p className="text-background/70 mb-8">
              Don't just take our word for it. Here's what our satisfied clients have to say about their experience working with Dcode Studio.
            </p>
            <div className="flex gap-4">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center hover:bg-background hover:text-foreground transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-background/20 flex items-center justify-center hover:bg-background hover:text-foreground transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Side - Testimonial Card */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full gradient-gold flex items-center justify-center opacity-50">
              <Quote className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="bg-background/5 backdrop-blur-sm rounded-2xl p-8 lg:p-10 border border-background/10">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-500 ${
                    index === activeIndex
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4 absolute inset-0 p-8 lg:p-10"
                  }`}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-primary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-lg lg:text-xl leading-relaxed mb-8">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-background/60 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-8 bg-primary"
                      : "bg-background/30 hover:bg-background/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
