import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Car, MapPin, Clock, CreditCard, Settings, LogOut, 
  Navigation, Star, ChevronRight, Bell, User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import logo from "@/assets/rideon-logo.png";

const Dashboard = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");

  const recentRides = [
    { id: 1, from: "Downtown Station", to: "Airport Terminal 2", date: "Today", price: "$24.50", rating: 5 },
    { id: 2, from: "Home", to: "Office Complex", date: "Yesterday", price: "$12.00", rating: 4 },
    { id: 3, from: "Mall Plaza", to: "Central Park", date: "Dec 5", price: "$8.75", rating: 5 },
  ];

  const quickActions = [
    { icon: Car, label: "Book Ride", path: "/driver-mode", color: "bg-primary" },
    { icon: MapPin, label: "Saved Places", path: "#", color: "bg-accent" },
    { icon: Clock, label: "Ride History", path: "#", color: "bg-secondary" },
    { icon: CreditCard, label: "Payments", path: "#", color: "bg-muted" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <div className="mb-8 animate-slide-up">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-3xl font-bold">
                  Good morning, <span className="text-primary">Rider</span>!
                </h1>
                <p className="text-muted-foreground mt-1">
                  Where would you like to go today?
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Bell className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <User className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="glass-card p-6 mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-display text-lg font-semibold mb-4">Book a Ride</h2>
            <div className="space-y-3">
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full" />
                <Input
                  placeholder="Pickup location"
                  className="pl-10"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                />
              </div>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-destructive rounded-full" />
                <Input
                  placeholder="Where to?"
                  className="pl-10"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <Button className="w-full btn-primary gap-2">
                <Navigation className="w-4 h-4" />
                Find Rides
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-display text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-3">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.path}
                  className="glass-card p-4 text-center hover:shadow-glow transition-all duration-300 group"
                >
                  <div className={`w-10 h-10 ${action.color} rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    {action.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Driver Mode CTA */}
          <Link to="/driver-mode">
            <div
              className="glass-card p-6 mb-8 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20 hover:shadow-glow transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center">
                    <Car className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg">Driver Mode</h3>
                    <p className="text-sm text-muted-foreground">
                      Start driving and earn money
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          </Link>

          {/* Recent Rides */}
          <div className="animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <h2 className="font-display text-lg font-semibold mb-4">Recent Rides</h2>
            <div className="space-y-3">
              {recentRides.map((ride) => (
                <div
                  key={ride.id}
                  className="glass-card p-4 flex items-center justify-between hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center">
                      <Car className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">
                        {ride.from} → {ride.to}
                      </div>
                      <div className="text-xs text-muted-foreground">{ride.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-sm">{ride.price}</div>
                    <div className="flex items-center gap-1 text-xs text-warning">
                      <Star className="w-3 h-3 fill-current" />
                      {ride.rating}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
