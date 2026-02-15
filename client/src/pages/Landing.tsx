import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Shield, MapPin, Zap, Info, ArrowRight, ShieldCheck, Navigation, Activity } from "lucide-react";

export default function Landing() {
  const features = [
    {
      title: "Safe Route Prediction",
      description: "AI-powered analysis of criminal activity and incident reports to find your safest path.",
      icon: Shield,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: "Real-time Safety Insights",
      description: "Stay updated with community reports on lighting, suspicious activity, and local hazards.",
      icon: Activity,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Eco-Friendly Routing",
      description: "Minimize your environmental impact with routes optimized for lower pollution exposure.",
      icon: Zap,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      title: "Traffic Intelligence",
      description: "Avoid congestion and busy intersections with smart traffic flow integration.",
      icon: Navigation,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold tracking-tight">SafeRoute AI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How it Works</a>
              <Link href="/map">
                <Button variant="default" size="sm">
                  Launch Map
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                  Navigate with Confidence, <span className="text-primary">Arrive Safely.</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                  SafeRoute AI combines crime data, environmental metrics, and real-time community reports to find the most secure path for your journey.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/map">
                    <Button size="lg" className="w-full sm:w-auto gap-2 text-lg px-8">
                      Get Safe Directions <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8">
                    Learn More
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Background Wash */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_50%,rgba(var(--primary-rgb),0.1)_0%,transparent_100%)]" />
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Intelligence in Every Step</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our multi-layered analysis ensures you have all the information needed to make safer travel decisions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="p-6 bg-card rounded-xl border hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-lg ${feature.bg} flex items-center justify-center mb-6`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to find your safest route?</h2>
                <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto">
                  Join thousands of users who trust SafeRoute AI for their daily commutes and nighttime walks.
                </p>
                <Link href="/map">
                  <Button size="lg" variant="secondary" className="text-lg px-10">
                    Try SafeRoute Now
                  </Button>
                </Link>
              </div>
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span className="font-bold">SafeRoute AI</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2026 SafeRoute AI. All rights reserved. Built for security.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
