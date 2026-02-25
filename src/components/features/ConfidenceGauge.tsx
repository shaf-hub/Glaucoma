import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ConfidenceGaugeProps {
  value: number;
  prediction: "healthy" | "glaucoma_risk";
  size?: number;
}

export default function ConfidenceGauge({ value, prediction, size = 160 }: ConfidenceGaugeProps) {
  const [animated, setAnimated] = useState(0);
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), 200);
    return () => clearTimeout(timer);
  }, [value]);

  const isHealthy = prediction === "healthy";
  const arcColor = isHealthy ? "hsl(152, 60%, 42%)" : "hsl(0, 72%, 55%)";
  const bgColor = isHealthy ? "text-healthy" : "text-risk";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted/60"
        />
        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={arcColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="confidence-ring"
        />
      </svg>
      {/* Center text */}
      <div className="absolute flex flex-col items-center">
        <span className={cn("font-display text-3xl font-bold tabular-nums", bgColor)}>
          {animated.toFixed(1)}
        </span>
        <span className="text-xs font-medium text-muted-foreground">% confidence</span>
      </div>
    </div>
  );
}
