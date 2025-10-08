"use client";

import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number | ReactNode;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
  loading?: boolean;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  className = "",
  loading = false,
}: StatCardProps) {
  return (
    <div className={`stat-card fade-in ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="metric-label">{title}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground/60 mt-1">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        )}
      </div>

      {loading ? (
        <div className="space-y-2">
          <div className="skeleton-title" />
          <div className="skeleton-text w-1/2" />
        </div>
      ) : (
        <>
          <div className="metric-value mb-2">
            {typeof value === "string" || typeof value === "number"
              ? value
              : value}
          </div>

          {trend && trendValue && (
            <div className="flex items-center gap-1">
              <span
                className={`text-xs font-medium ${
                  trend === "up"
                    ? "text-green-500"
                    : trend === "down"
                      ? "text-red-500"
                      : "text-muted-foreground"
                }`}
              >
                {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}{" "}
                {trendValue}
              </span>
              <span className="text-xs text-muted-foreground/60">
                vs last period
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
