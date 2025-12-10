import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Power, MapPin, Navigation2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import SpeedGauge from "@/components/SpeedGauge";
import DriverStats from "@/components/DriverStats";
import StatusIndicator from "@/components/StatusIndicator";
import TrafficAlert from "@/components/TrafficAlert";
import logo from "@/assets/rideon-logo.png";

const DriverMode = () => {
  const [isActive, setIsActive] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [status, setStatus] = useState<"driving" | "idle" | "traffic">("idle");
  const [stoppedSeconds, setStoppedSeconds] = useState(0);
  const [showTrafficAlert, setShowTrafficAlert] = useState(false);
  const [stats, setStats] = useState({
    distance: 0,
    duration: 0,
    trips: 0,
  });
  const { toast } = useToast();

  const TRAFFIC_THRESHOLD = 10; // seconds before showing traffic alert

  // Simulate speed changes
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setSpeed((prev) => {
        // Random speed simulation
        const change = Math.random() * 20 - 10;
        let newSpeed = prev + change;
        
        // Occasionally stop (simulate traffic)
        if (Math.random() < 0.1) {
          newSpeed = 0;
        }
        
        return Math.max(0, Math.min(120, Math.round(newSpeed)));
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  // Update status and track stopped time
  useEffect(() => {
    if (speed === 0 && isActive) {
      setStoppedSeconds((prev) => prev + 1);
      
      if (stoppedSeconds > 0 && stoppedSeconds < TRAFFIC_THRESHOLD) {
        setStatus("idle");
      } else if (stoppedSeconds >= TRAFFIC_THRESHOLD) {
        setStatus("traffic");
        if (stoppedSeconds === TRAFFIC_THRESHOLD) {
          setShowTrafficAlert(true);
          toast({
            title: "Traffic Detected",
            description: "Your vehicle has been stopped for over 10 seconds.",
            variant: "destructive",
          });
        }
      }
    } else if (speed > 0) {
      setStatus("driving");
      setStoppedSeconds(0);
      setShowTrafficAlert(false);
      
      // Update distance (very simplified)
      if (isActive) {
        setStats((prev) => ({
          ...prev,
          distance: prev.distance + speed / 3600, // km per second
          duration: prev.duration + 1/60, // minutes
        }));
      }
    }
  }, [speed, stoppedSeconds, isActive, toast]);

  // Counter for stopped time
  useEffect(() => {
    if (!isActive || speed !== 0) return;
    
    const timer = setInterval(() => {
      setStoppedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, speed]);

  const toggleDriving = () => {
    if (!isActive) {
      setIsActive(true);
      setSpeed(30);
      setStats((prev) => ({ ...prev, trips: prev.trips + 1 }));
      toast({
        title: "Driver Mode Activated",
        description: "You're now online and ready to drive!",
      });
    } else {
      setIsActive(false);
      setSpeed(0);
      setStatus("idle");
      setStoppedSeconds(0);
      toast({
        title: "Driver Mode Deactivated",
        description: "You're now offline.",
      });
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      status === "traffic" ? "bg-destructive/5" : 
      status === "driving" ? "bg-primary/5" : "bg-background"
    }`}>
      <TrafficAlert
        isVisible={showTrafficAlert}
        stoppedSeconds={stoppedSeconds}
        onDismiss={() => setShowTrafficAlert(false)}
      />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <img src={logo} alt="RideOn" className="h-8 w-auto" />
            <span className="font-display font-bold">
              Driver<span className="text-primary">Mode</span>
            </span>
          </div>
          <div className="w-16" />
        </div>
      </header>

      <main className="pt-20 pb-8">
        <div className="container mx-auto px-4 max-w-lg">
          {/* Map Placeholder */}
          <div
            className="relative h-48 rounded-2xl mb-6 overflow-hidden animate-fade-in"
            style={{
              background: "linear-gradient(135deg, hsl(var(--muted)) 0%, hsl(var(--accent)) 100%)",
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Map view coming soon
                </p>
              </div>
            </div>
            {isActive && (
              <div className="absolute top-4 left-4 glass-card px-3 py-1.5 text-xs font-medium flex items-center gap-2">
                <Navigation2 className="w-3 h-3 text-primary" />
                <span>Live Location Active</span>
              </div>
            )}
          </div>

          {/* Speed Gauge */}
          <div className="glass-card p-6 mb-6 flex justify-center animate-scale-in">
            <SpeedGauge speed={speed} />
          </div>

          {/* Status */}
          <div className="mb-6">
            <StatusIndicator status={status} />
          </div>

          {/* Traffic Stop Timer */}
          {status === "traffic" && (
            <div className="glass-card p-4 mb-6 text-center bg-destructive/5 border-destructive/20 animate-slide-up">
              <div className="text-sm text-muted-foreground mb-1">
                Stopped in traffic for
              </div>
              <div className="font-display text-3xl font-bold text-destructive">
                {stoppedSeconds}s
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="mb-8">
            <DriverStats
              distance={stats.distance}
              duration={stats.duration}
              trips={stats.trips}
              status={status}
            />
          </div>

          {/* Toggle Button */}
          <Button
            onClick={toggleDriving}
            size="lg"
            className={`w-full h-16 text-lg font-semibold gap-3 transition-all duration-300 ${
              isActive
                ? "bg-destructive hover:bg-destructive/90"
                : "btn-primary"
            }`}
          >
            <Power className="w-6 h-6" />
            {isActive ? "Stop Driving" : "Start Driving"}
          </Button>
        </div>
      </main>
    </div>
  );
};

export default DriverMode;
