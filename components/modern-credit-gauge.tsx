"use client";

import { useEffect, useState } from "react";

interface ModernCreditGaugeProps {
  score: number;
  maxScore?: number;
  size?: "sm" | "md" | "lg";
}

export function ModernCreditGauge({
  score,
  maxScore = 1000,
  size = "md",
}: ModernCreditGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  const safeScore = Math.min(maxScore, Math.max(0, score));
  const percentage = (safeScore / maxScore) * 100;

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const stepValue = safeScore / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= safeScore) {
        setAnimatedScore(safeScore);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [safeScore]);

  const getScoreColor = () => {
    if (percentage < 30) return "#ef4444";
    if (percentage < 70) return "#f59e0b";
    return "#10b981";
  };

  const getScoreLabel = () => {
    if (percentage < 30) return "Poor";
    if (percentage < 50) return "Fair";
    if (percentage < 70) return "Good";
    return "Excellent";
  };

  const sizeClasses = {
    sm: "w-32 h-32",
    md: "w-40 h-40",
    lg: "w-48 h-48",
  };

  const scoreColor = getScoreColor();
  const circumference = 2 * Math.PI * 60;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className={`relative ${sizeClasses[size]} fade-in`}>
      <svg
        className="w-full h-full transform -rotate-90"
        viewBox="0 0 140 140"
      >
        <circle
          cx="70"
          cy="70"
          r="60"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="8"
          opacity="0.2"
        />

        <circle
          cx="70"
          cy="70"
          r="60"
          fill="none"
          stroke={scoreColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
          style={{
            filter: `drop-shadow(0 0 8px ${scoreColor}40)`,
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div
          className="text-4xl font-bold mb-1 glow-sm"
          style={{ color: scoreColor }}
        >
          {animatedScore}
        </div>
        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {getScoreLabel()}
        </div>
        <div className="text-xs text-muted-foreground/60 mt-1">
          /{maxScore}
        </div>
      </div>

      <div
        className="absolute inset-0 rounded-full blur-2xl opacity-20 animate-pulse"
        style={{
          background: `radial-gradient(circle, ${scoreColor} 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}
