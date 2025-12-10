import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TrafficAlertProps {
  isVisible: boolean;
  stoppedSeconds: number;
  onDismiss: () => void;
}

const TrafficAlert = ({ isVisible, stoppedSeconds, onDismiss }: TrafficAlertProps) => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isVisible) {
      setShow(true);
    } else {
      const timeout = setTimeout(() => setShow(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [isVisible]);

  const handleViewDetails = () => {
    navigate(`/notifications?type=traffic&stopped=${stoppedSeconds}`);
  };

  if (!show) return null;

  return (
    <div
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md ${
        isVisible ? "animate-slide-up" : "opacity-0 -translate-y-4"
      } transition-all duration-300`}
    >
      <div className="bg-destructive text-destructive-foreground rounded-2xl p-5 shadow-2xl shadow-destructive/30">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-destructive-foreground/20 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h4 className="font-display font-bold text-lg">
              Car Stopped in Traffic
            </h4>
            <p className="text-sm opacity-90 mt-1">
              Your vehicle has been stationary for an extended period.
            </p>
            <div className="flex items-center gap-2 mt-3 text-sm">
              <Clock className="w-4 h-4" />
              <span>Stopped for {stoppedSeconds} seconds</span>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-3 mt-4">
              <Button
                onClick={handleViewDetails}
                size="sm"
                className="bg-destructive-foreground/20 hover:bg-destructive-foreground/30 text-destructive-foreground gap-2"
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive-foreground/80 hover:text-destructive-foreground hover:bg-destructive-foreground/10"
                onClick={onDismiss}
              >
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficAlert;
