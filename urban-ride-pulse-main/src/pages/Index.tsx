import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Car, 
  AlertOctagon, 
  Gauge, 
  Shield, 
  Eye, 
  BarChart3 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import FeatureCard from "@/components/FeatureCard";
import heroImage from "@/assets/hero-city.jpg";
import logo from "@/assets/rideon-logo.png";

const Index = () => {
  const features = [
    {
      icon: AlertOctagon,
      title: "Smart Stop Detection",
      description: "Detects when the car stops in traffic and alerts the user instantly. Never miss a traffic stop or unexpected halt.",
      example: "Auto-detects stops > 10 seconds",
    },
    {
      icon: Gauge,
      title: "Traffic-Aware Driving Insights",
      description: "Shows real-time speed, stop duration, and road behaviour like a real driving assistant with visual feedback.",
      example: "Live speed & status tracking",
    },
    {
      icon: Shield,
      title: "Instant Safety Alerts",
      description: "If the vehicle halts suddenly or stays idle too long, the system sends an auto safety message to keep you informed.",
      example: "Push notifications on idle",
    },
    {
      icon: Car,
      title: "Real-Time Ride Dashboard",
      description: "See your ride's movement, speed changes, and stop points in a beautiful live view with intuitive gauges.",
      example: "Distance, time & trip stats",
    },
    {
      icon: Eye,
      title: "Always-On Monitoring",
      description: "System keeps working in background—even when the driver is idle or moving slowly. No interruptions.",
      example: "Background status tracking",
    },
    {
      icon: BarChart3,
      title: "Trusted Driving Analytics",
      description: "Shows driving patterns, idle time, distance covered, and stop statistics with beautiful charts and summaries.",
      example: "Daily & weekly reports",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-16 min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-8 animate-fade-in">
              <img 
                src={logo} 
                alt="RideOn" 
                className="h-28 w-auto mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500" 
              />
            </div>
            
            <h1 
              className="font-display text-5xl md:text-7xl font-bold mb-6 animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              Your Ride,{" "}
              <span className="gradient-text">Your Way</span>
            </h1>
            
            <p
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              Experience intelligent ride monitoring with RideOn. Smart traffic detection, 
              real-time alerts, and comprehensive driving analytics—all in one powerful dashboard.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              <Link to="/auth?mode=signup">
                <Button size="lg" className="btn-primary gap-2 text-lg px-8 h-14 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/driver-mode">
                <Button size="lg" variant="outline" className="gap-2 text-lg px-8 h-14 rounded-2xl border-2 hover:bg-primary/5 transition-all duration-300">
                  <Car className="w-5 h-5" />
                  Try Drive Mode
                </Button>
              </Link>
            </div>

            <div
              className="mt-20 flex items-center justify-center gap-8 md:gap-12 text-muted-foreground animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="text-center group cursor-default">
                <div className="font-display text-4xl font-bold text-foreground group-hover:text-primary transition-colors">10M+</div>
                <div className="text-sm mt-1">Happy Riders</div>
              </div>
              <div className="w-px h-14 bg-border" />
              <div className="text-center group cursor-default">
                <div className="font-display text-4xl font-bold text-foreground group-hover:text-primary transition-colors">500K+</div>
                <div className="text-sm mt-1">Active Drivers</div>
              </div>
              <div className="w-px h-14 bg-border" />
              <div className="text-center group cursor-default">
                <div className="font-display text-4xl font-bold text-foreground group-hover:text-primary transition-colors">99.9%</div>
                <div className="text-sm mt-1">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Powerful Features
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Why Choose <span className="gradient-text">RideOn</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Built for real-world driving scenarios with intelligent monitoring 
              and instant notifications that keep you informed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                example={feature.example}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Three simple steps to start monitoring your rides
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Sign Up",
                description: "Create your free account in seconds with just email and password",
              },
              {
                step: "02",
                title: "Start Driving",
                description: "Activate Drive Mode and let RideOn monitor your journey in real-time",
              },
              {
                step: "03",
                title: "Stay Informed",
                description: "Get instant alerts for traffic stops, idle time, and driving insights",
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
                  <span className="font-display text-2xl font-bold text-primary-foreground">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-card p-10 md:p-16 text-center max-w-3xl mx-auto animate-fade-in">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-text">RideOn</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Join thousands of drivers who trust RideOn for intelligent ride monitoring 
              and real-time traffic insights.
            </p>
            <Link to="/auth?mode=signup">
              <Button size="lg" className="btn-primary gap-2 text-lg px-10 h-14 rounded-2xl shadow-lg shadow-primary/30">
                Start Monitoring Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="RideOn" className="h-10 w-auto" />
              <span className="font-display font-bold text-xl">
                Ride<span className="text-primary">On</span>
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2024 RideOn. Smart ride monitoring for modern drivers.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
