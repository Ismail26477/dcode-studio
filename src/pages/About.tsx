import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Target, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-living-room.jpg";

const team = [
  {
    name: "Arjun Mehta",
    role: "Founder & Principal Designer",
    bio: "20+ years of experience in luxury residential and commercial design.",
  },
  {
    name: "Priya Kapoor",
    role: "Senior Interior Designer",
    bio: "Specializes in modern minimalist and sustainable design solutions.",
  },
  {
    name: "Vikram Singh",
    role: "Project Manager",
    bio: "Ensures seamless execution and timely delivery of all projects.",
  },
  {
    name: "Ananya Sharma",
    role: "Design Consultant",
    bio: "Expert in color theory and space optimization strategies.",
  },
];

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every project, paying attention to the smallest details.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with clients to understand and exceed their expectations.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We embrace new technologies and design trends to deliver cutting-edge solutions.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our love for design drives us to create spaces that inspire and delight.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
                About Dcode Studio
              </span>
              <h1 className="text-4xl lg:text-6xl font-serif font-semibold mb-6">
                Designing Spaces, Defining Lifestyles
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                For over a decade, Dcode Studio has been transforming ordinary spaces into extraordinary experiences. Our team of passionate designers combines creativity with functionality to deliver interiors that truly reflect your personality.
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Work With Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Our design philosophy"
                className="rounded-2xl shadow-large"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-large">
                <p className="text-4xl font-serif font-bold">10+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-serif font-semibold mb-8 text-center">
              Our Story
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                Founded in 2014 by Arjun Mehta, Dcode Studio emerged from a simple yet powerful vision: to make exceptional interior design accessible to everyone. What started as a small studio in Mumbai has grown into one of India's most trusted interior design firms.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                The name "Dcode" represents our philosophy of decoding spaces and understanding each client's unique needs, translating them into beautiful, functional interiors. The "Studio" reflects our creative, collaborative approach to design.
              </p>
              <p className="text-lg leading-relaxed">
                Today, we've completed over 250 projects across India, from cozy apartments to sprawling villas, from innovative startups to established corporations. Our approach remains the same: listen carefully, design thoughtfully, and execute flawlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
              Our Values
            </span>
            <h2 className="text-3xl lg:text-5xl font-serif font-semibold">
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-8 rounded-2xl bg-card border border-border text-center hover-lift"
              >
                <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-2 block">
              Our Team
            </span>
            <h2 className="text-3xl lg:text-5xl font-serif font-semibold mb-4">
              Meet the Experts
            </h2>
            <p className="text-muted-foreground">
              A passionate team of designers, architects, and project managers dedicated to bringing your vision to life.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mx-auto mb-6 flex items-center justify-center">
                  <span className="text-3xl font-serif font-semibold text-primary">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-serif font-semibold mb-1 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-semibold mb-6">
            Let's Create Something Beautiful Together
          </h2>
          <p className="text-background/70 mb-8 max-w-2xl mx-auto">
            Ready to transform your space? Our team is here to guide you through every step of your interior design journey.
          </p>
          <Button
            variant="hero"
            size="xl"
            className="bg-background text-foreground hover:bg-background/90"
            asChild
          >
            <Link to="/contact">
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
