import { Card, CardContent } from "@/components/ui/card";
import { Target, Lightbulb, Shield, Heart } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import teamImage from "@assets/generated_images/company_team_photo.png";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We're committed to delivering innovative solutions that create real value for our clients.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Staying at the forefront of technology to provide cutting-edge solutions.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "Building trust through transparency, honesty, and reliable delivery.",
    },
    {
      icon: Heart,
      title: "Client-Focused",
      description: "Your success is our success. We partner with you every step of the way.",
    },
  ];

  const stats = [
    { value: "5+", label: "Years in Business" },
    { value: "200+", label: "Projects Completed" },
    { value: "100+", label: "Happy Clients" },
    { value: "30+", label: "Team Members" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-3">
                <h1 className="text-4xl lg:text-5xl font-bold mb-6">About TechVision</h1>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Founded with a vision to bridge the gap between cutting-edge technology and business needs, TechVision has grown into a trusted partner for organizations seeking to harness the power of AI and custom software solutions.
                  </p>
                  <p>
                    Our journey began with a simple belief: technology should empower businesses, not complicate them. Today, we work with clients across industries, helping them navigate digital transformation with confidence.
                  </p>
                  <p className="text-xl font-semibold text-foreground mt-8">
                    "Our mission is to make advanced technology accessible and impactful for businesses of all sizes."
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2">
                <img
                  src={teamImage}
                  alt="Our Team"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} data-testid={`card-value-${index}`}>
                    <CardContent className="pt-6">
                      <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Impact</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Results that speak for themselves
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center" data-testid={`stat-${index}`}>
                  <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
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
