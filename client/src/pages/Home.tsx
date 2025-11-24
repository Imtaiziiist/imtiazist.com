import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Sparkles, Code, Cloud, Users, Repeat } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@assets/generated_images/hero_background_technology_workspace.png";
import aiImage from "@assets/generated_images/ai_solutions_service_illustration.png";
import softwareImage from "@assets/generated_images/software_development_service_illustration.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <section
          className="relative h-[80vh] flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(${heroImage})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "10% 30%",
          }}
        >
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center z-10">
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Innovation Meets Excellence in AI & Software
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Transform your business with cutting-edge artificial intelligence and custom software solutions tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-primary/90 backdrop-blur-sm border border-primary-border" data-testid="button-hero-get-started">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
                  data-testid="button-hero-learn-more"
                >
                  Learn More
                </Button>
              </Link>
            </div>
            <p className="text-white/70 text-sm mt-8">Trusted by 100+ companies worldwide</p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card data-testid="card-innovation">
                <CardHeader>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Innovation First</CardTitle>
                  <CardDescription>
                    Leveraging the latest technologies to deliver cutting-edge solutions that drive your business forward.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card data-testid="card-expertise">
                <CardHeader>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Code className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Expert Team</CardTitle>
                  <CardDescription>
                    Our seasoned professionals bring years of experience in AI, machine learning, and software development.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card data-testid="card-results">
                <CardHeader>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Proven Results</CardTitle>
                  <CardDescription>
                    Delivering measurable outcomes that enhance efficiency, reduce costs, and accelerate growth.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Services</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Comprehensive solutions designed to transform your business through technology
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="flex flex-col md:flex-row gap-6" data-testid="service-preview-ai">
                <div className="md:w-2/5">
                  <img
                    src={aiImage}
                    alt="AI Solutions"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="md:w-3/5">
                  <h3 className="text-2xl font-semibold mb-3">AI Solutions</h3>
                  <p className="text-muted-foreground mb-4">
                    Harness the power of artificial intelligence to automate processes, gain insights, and make data-driven decisions.
                  </p>
                  <Link href="/services">
                    <Button variant="ghost" className="px-0" data-testid="link-service-ai">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6" data-testid="service-preview-software">
                <div className="md:w-2/5">
                  <img
                    src={softwareImage}
                    alt="Custom Software"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="md:w-3/5">
                  <h3 className="text-2xl font-semibold mb-3">Custom Software Development</h3>
                  <p className="text-muted-foreground mb-4">
                    Build scalable, secure, and user-friendly applications tailored to your specific business requirements.
                  </p>
                  <Link href="/services">
                    <Button variant="ghost" className="px-0" data-testid="link-service-software">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Let's discuss how our AI and software solutions can help you achieve your goals.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" data-testid="button-cta-contact">
                Contact Us Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
