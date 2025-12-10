import { useEffect, useState, useRef } from "react";

interface SpeedGaugeProps {
  speed: number;
  maxSpeed?: number;
}

const SpeedGauge = ({ speed, maxSpeed = 120 }: SpeedGaugeProps) => {
  const [displaySpeed, setDisplaySpeed] = useState(0);
  const previousSpeed = useRef(speed);

  useEffect(() => {
    const diff = speed - previousSpeed.current;
    const steps = 20;
    const increment = diff / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setDisplaySpeed((prev) => {
        const newSpeed = previousSpeed.current + increment * step;
        return Math.max(0, Math.min(maxSpeed, Math.round(newSpeed)));
      });

      if (step >= steps) {
        clearInterval(interval);
        previousSpeed.current = speed;
      }
    }, 16);

    return () => clearInterval(interval);
  }, [speed, maxSpeed]);

  const rotation = (displaySpeed / maxSpeed) * 180 - 90;
  const isMoving = displaySpeed > 0;

  return (
    <div className="relative w-64 h-40">
      {/* Gauge Background */}
      <svg viewBox="0 0 200 110" className="w-full h-full">
        {/* Background Arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="12"
          strokeLinecap="round"
        />
        
        {/* Progress Arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${(displaySpeed / maxSpeed) * 251} 251`}
          className="transition-all duration-300"
          style={{
            filter: isMoving ? "drop-shadow(0 0 8px hsl(var(--primary) / 0.6))" : "none",
          }}
        />

        {/* Speed Markers */}
        {[0, 30, 60, 90, 120].map((marker, i) => {
          const angle = (marker / maxSpeed) * 180 - 90;
          const rad = (angle * Math.PI) / 180;
          const x = 100 + 95 * Math.cos(rad);
          const y = 100 + 95 * Math.sin(rad);
          return (
            <text
              key={marker}
              x={x}
              y={y}
              textAnchor="middle"
              className="text-[10px] fill-muted-foreground"
            >
              {marker}
            </text>
          );
        })}

        {/* Needle */}
        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: "100px 100px",
            transition: "transform 0.3s ease-out",
          }}
        >
          <polygon
            points="100,30 96,100 104,100"
            fill="hsl(var(--foreground))"
          />
          <circle cx="100" cy="100" r="8" fill="hsl(var(--foreground))" />
          <circle cx="100" cy="100" r="4" fill="hsl(var(--primary))" />
        </g>
      </svg>

      {/* Speed Display */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
        <div className="font-display text-4xl font-bold text-foreground">
          {displaySpeed}
        </div>
        <div className="text-xs text-muted-foreground uppercase tracking-wider">
          km/h
        </div>
      </div>
    </div>
  );
};

export default SpeedGauge;
