import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Code2, Cloud, TrendingUp, Check } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import aiImage from "@assets/generated_images/ai_solutions_service_illustration.png";
import softwareImage from "@assets/generated_images/software_development_service_illustration.png";
import cloudImage from "@assets/generated_images/cloud_integration_service_illustration.png";
import consultingImage from "@assets/generated_images/consulting_services_illustration.png";

export default function Services() {
  const services = [
    {
      icon: Brain,
      title: "AI Solutions",
      description: "Transform your business with intelligent automation and machine learning capabilities.",
      features: [
        "Machine Learning Models",
        "Natural Language Processing",
        "Computer Vision",
        "Predictive Analytics",
      ],
      image: aiImage,
    },
    {
      icon: Code2,
      title: "Custom Software Development",
      description: "Build scalable, secure applications tailored to your unique business needs.",
      features: [
        "Web & Mobile Applications",
        "API Development & Integration",
        "Database Architecture",
        "Legacy System Modernization",
      ],
      image: softwareImage,
    },
    {
      icon: Cloud,
      title: "Cloud Integration",
      description: "Seamlessly migrate and optimize your infrastructure for the cloud.",
      features: [
        "Cloud Migration Strategy",
        "Multi-Cloud Architecture",
        "DevOps & CI/CD",
        "Infrastructure as Code",
      ],
      image: cloudImage,
    },
    {
      icon: TrendingUp,
      title: "Technology Consulting",
      description: "Strategic guidance to leverage technology for maximum business impact.",
      features: [
        "Digital Transformation",
        "Technology Roadmapping",
        "Security & Compliance",
        "Performance Optimization",
      ],
      image: consultingImage,
    },
  ];

  const process = [
    { step: "01", title: "Discovery", description: "Understanding your needs and goals" },
    { step: "02", title: "Design", description: "Creating the optimal solution architecture" },
    { step: "03", title: "Development", description: "Building with best practices and agility" },
    { step: "04", title: "Deployment", description: "Launching and ensuring smooth operation" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <section className="py-16 lg:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Services</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Comprehensive technology solutions designed to drive innovation and deliver measurable results for your business.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="overflow-hidden" data-testid={`card-service-${index}`}>
                    <div className="aspect-video w-full overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader>
                      <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-2xl">{service.title}</CardTitle>
                      <CardDescription className="text-base">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm">
                            <Check className="h-4 w-4 text-primary flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact">
                        <Button className="w-full" data-testid={`button-service-contact-${index}`}>
                          Get Started
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A proven methodology that ensures successful project delivery
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((item, index) => (
                <div key={index} className="text-center" data-testid={`process-step-${index}`}>
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
