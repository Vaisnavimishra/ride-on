import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  example: string;
  index: number;
}

const FeatureCard = ({ icon: Icon, title, description, example, index }: FeatureCardProps) => {
  return (
    <div
      className="group relative glass-card p-6 hover:shadow-glow transition-all duration-500 overflow-hidden animate-fade-in"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        {/* Icon container with animation */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
          <Icon className="w-7 h-7 text-primary group-hover:scale-110 transition-transform duration-300" />
        </div>
        
        {/* Title */}
        <h3 className="font-display text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        
        {/* Real-world example badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border/50 text-xs text-muted-foreground group-hover:bg-primary/10 group-hover:border-primary/20 group-hover:text-foreground transition-all duration-300">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          {example}
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
