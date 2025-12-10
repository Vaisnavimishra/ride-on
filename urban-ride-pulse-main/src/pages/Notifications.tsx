import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle, Clock, Car, Bell, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/rideon-logo.png";

const Notifications = () => {
  const [searchParams] = useSearchParams();
  const stoppedTime = searchParams.get("stopped") || "0";
  const type = searchParams.get("type") || "traffic";

  const notifications = [
    {
      id: 1,
      type: "traffic",
      title: "Traffic Stop Detected",
      message: `Your car is currently stopped in traffic for ${stoppedTime} seconds.`,
      time: "Just now",
      icon: AlertTriangle,
      color: "destructive",
      active: true,
    },
    {
      id: 2,
      type: "safety",
      title: "Safety Check Completed",
      message: "All vehicle monitoring systems are functioning normally.",
      time: "5 minutes ago",
      icon: CheckCircle,
      color: "primary",
      active: false,
    },
    {
      id: 3,
      type: "idle",
      title: "Extended Idle Detected",
      message: "Your vehicle was idle for 15 minutes. Engine turned off to save fuel.",
      time: "1 hour ago",
      icon: Clock,
      color: "warning",
      active: false,
    },
    {
      id: 4,
      type: "trip",
      title: "Trip Completed",
      message: "Your last trip covered 12.5 km in 35 minutes. Great driving!",
      time: "2 hours ago",
      icon: Car,
      color: "primary",
      active: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            to="/driver-mode"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Drive</span>
          </Link>
          <div className="flex items-center gap-2">
            <img src={logo} alt="RideOn" className="h-8 w-auto" />
          </div>
          <div className="w-24" />
        </div>
      </header>

      <main className="pt-24 pb-8">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Page Title */}
          <div className="flex items-center gap-3 mb-8 animate-fade-in">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <Bell className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">Notifications</h1>
              <p className="text-sm text-muted-foreground">Stay updated with your ride status</p>
            </div>
          </div>

          {/* Active Alert Banner */}
          {type === "traffic" && parseInt(stoppedTime) > 0 && (
            <div className="glass-card p-6 mb-6 border-destructive/30 bg-destructive/5 animate-slide-up">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-destructive/20">
                  <AlertTriangle className="w-8 h-8 text-destructive" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-destructive mb-2">
                    Car Stopped in Traffic
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Your vehicle has been stationary for an extended period. This notification 
                    helps you track traffic stops and idle time.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-destructive/10 border border-destructive/20">
                      <Clock className="w-5 h-5 text-destructive" />
                      <span className="font-display text-2xl font-bold text-destructive">
                        {stoppedTime}s
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">Time stopped</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications List */}
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div
                key={notification.id}
                className={`glass-card p-5 transition-all duration-300 hover:shadow-md animate-fade-in ${
                  notification.active ? "border-primary/30 bg-primary/5" : ""
                }`}
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-2.5 rounded-xl ${
                      notification.color === "destructive"
                        ? "bg-destructive/10"
                        : notification.color === "warning"
                        ? "bg-amber-500/10"
                        : "bg-primary/10"
                    }`}
                  >
                    <notification.icon
                      className={`w-5 h-5 ${
                        notification.color === "destructive"
                          ? "text-destructive"
                          : notification.color === "warning"
                          ? "text-amber-500"
                          : "text-primary"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-semibold text-foreground">
                        {notification.title}
                      </h4>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {notification.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Clear All Button */}
          <div className="mt-8 text-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Button variant="outline" className="gap-2">
              <XCircle className="w-4 h-4" />
              Clear All Notifications
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Notifications;
