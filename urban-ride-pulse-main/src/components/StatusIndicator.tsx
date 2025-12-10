interface StatusIndicatorProps {
  status: "driving" | "idle" | "traffic";
}

const StatusIndicator = ({ status }: StatusIndicatorProps) => {
  const statusConfig = {
    driving: {
      label: "Driving",
      description: "Currently on the move",
      color: "status-active",
      bgColor: "bg-primary/10",
      textColor: "text-primary",
    },
    idle: {
      label: "Idle",
      description: "Vehicle stationary",
      color: "status-warning",
      bgColor: "bg-warning/10",
      textColor: "text-warning",
    },
    traffic: {
      label: "Traffic Stop",
      description: "Stopped in traffic",
      color: "status-danger",
      bgColor: "bg-destructive/10",
      textColor: "text-destructive",
    },
  };

  const config = statusConfig[status];

  return (
    <div
      className={`glass-card p-4 flex items-center gap-4 ${config.bgColor} border-2 ${
        status === "traffic" ? "border-destructive/50" : "border-transparent"
      } animate-scale-in`}
    >
      <div className={`status-indicator ${config.color}`} />
      <div>
        <div className={`font-semibold ${config.textColor}`}>
          {config.label}
        </div>
        <div className="text-sm text-muted-foreground">
          {config.description}
        </div>
      </div>
    </div>
  );
};

export default StatusIndicator;
