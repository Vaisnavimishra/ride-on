import { Car, Navigation, Clock, AlertTriangle } from "lucide-react";

interface DriverStatsProps {
  distance: number;
  duration: number;
  trips: number;
  status: "driving" | "idle" | "traffic";
}

const DriverStats = ({ distance, duration, trips, status }: DriverStatsProps) => {
  const stats = [
    {
      icon: Navigation,
      label: "Distance",
      value: `${distance.toFixed(1)} km`,
      color: "text-primary",
    },
    {
      icon: Clock,
      label: "Duration",
      value: `${Math.floor(duration / 60)}h ${duration % 60}m`,
      color: "text-primary",
    },
    {
      icon: Car,
      label: "Total Trips",
      value: trips.toString(),
      color: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="glass-card p-4 text-center animate-fade-in"
        >
          <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
          <div className="font-display text-xl font-bold text-foreground">
            {stat.value}
          </div>
          <div className="text-xs text-muted-foreground uppercase tracking-wider">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DriverStats;
