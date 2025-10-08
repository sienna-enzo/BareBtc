"use client";

import { Wallet, TrendingUp, Clock, Award } from "lucide-react";
import { StatCard } from "./stat-card";

interface DashboardStatsProps {
  balance: number | null;
  creditScore: number | null;
  loanLimit: number | null;
  poolApy: number;
}

export function DashboardStats({
  balance,
  creditScore,
  loanLimit,
  poolApy,
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="sBTC Balance"
        value={balance !== null ? `${balance.toFixed(4)} sBTC` : "—"}
        icon={Wallet}
        loading={balance === null}
        className="slide-in-left"
      />

      <StatCard
        title="Credit Score"
        value={creditScore !== null ? creditScore : "—"}
        subtitle="Out of 1000"
        icon={Award}
        loading={creditScore === null}
        className="slide-in-left"
        style={{ animationDelay: "0.1s" } as any}
      />

      <StatCard
        title="Max Loan Amount"
        value={loanLimit !== null ? `${loanLimit.toFixed(2)} sBTC` : "—"}
        subtitle="Available to borrow"
        icon={TrendingUp}
        loading={loanLimit === null}
        className="slide-in-left"
        style={{ animationDelay: "0.2s" } as any}
      />

      <StatCard
        title="Pool APY"
        value={`${poolApy.toFixed(2)}%`}
        subtitle="Annual yield"
        icon={Clock}
        trend={poolApy > 0 ? "up" : poolApy < 0 ? "down" : "neutral"}
        trendValue={`${Math.abs(poolApy).toFixed(2)}%`}
        className="slide-in-left"
        style={{ animationDelay: "0.3s" } as any}
      />
    </div>
  );
}
