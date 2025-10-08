"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Award,
  Clock,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useWallet } from "@/hooks/use-wallet";
import { ModernConnectWallet } from "@/components/modern-connect-wallet";
import { ModernCreditGauge } from "@/components/modern-credit-gauge";
import { ActiveLoanCard } from "@/components/active-loan-card";
import { DashboardStats } from "@/components/dashboard-stats";
import { WithdrawTab } from "@/components/withdraw-tab";

export function ModernDashboard() {
  const {
    connected,
    address,
    balance,
    activeLoan,
    accountData,
    creditScore,
    loanElgibility,
    lenderInfo,
    poolInfo,
    timePerBlock,
    currentBlockHeight,
  } = useWallet();
  const router = useRouter();
  const [userType, setUserType] = useState<"borrower" | "lender" | null>(null);
  const [hasActiveLoan, setHasActiveLoan] = useState(false);
  const [depositAmount, setDepositAmount] = useState(0);

  const onTimeLoans = accountData.onTimeLoans || 0;
  const totalLoans = accountData.totalLoans || 0;
  const lenderBalance = lenderInfo.lenderBalance || 0;
  const lenderPoolBalance = lenderInfo.lenderPoolBalance || 0;
  const timeInPool = lenderInfo.timeInPool || 0;
  const unlockBlock = lenderInfo.unlockBlock || 0;
  const poolSize = poolInfo.poolSize || 0;
  const contractBalance = poolInfo.contractBalance || 0;
  const poolApy = ((contractBalance - poolSize) / (poolSize || 1)) * 100;

  useEffect(() => {
    if (connected) {
      setHasActiveLoan((activeLoan.amount || 0) > 0);
      setUserType(Math.random() > 0.5 ? "borrower" : "lender");
    }
  }, [connected, activeLoan.amount]);

  if (!connected) {
    return <ModernConnectWallet />;
  }

  const repaymentScore = () => {
    if (onTimeLoans > 0) {
      if (totalLoans < 5) {
        return (onTimeLoans * 700) / (totalLoans + 5);
      }
      return (onTimeLoans * 700) / totalLoans;
    }
    return 0;
  };

  const handleWithdraw = () => {
    setDepositAmount(0);
  };

  return (
    <div className="container py-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-3 fade-in">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text glow-sm">
          Dashboard
        </h1>
        {address && (
          <p className="text-muted-foreground">
            Welcome back,{" "}
            <span className="font-mono text-foreground">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
          </p>
        )}
      </div>

      <DashboardStats
        balance={balance}
        creditScore={creditScore}
        loanLimit={loanElgibility.loanLimit}
        poolApy={poolApy}
      />

      <Tabs
        defaultValue={userType || "borrower"}
        className="w-full fade-in"
        style={{ animationDelay: "0.2s" } as any}
      >
        <TabsList className="glass-card p-1 grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="borrower" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            Borrower
          </TabsTrigger>
          <TabsTrigger value="lender" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            Lender
          </TabsTrigger>
        </TabsList>

        <TabsContent value="borrower" className="space-y-6 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card glass-card-hover p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold gradient-text">
                    Credit Score
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your borrowing power
                  </p>
                </div>
                <Award className="w-8 h-8 text-primary opacity-50" />
              </div>

              <div className="flex justify-center py-6">
                {creditScore !== null ? (
                  <ModernCreditGauge score={creditScore} size="lg" />
                ) : (
                  <div className="skeleton h-40 w-40 rounded-full" />
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Interest Rate
                  </span>
                  <span className="font-semibold">
                    {loanElgibility.interestRate?.toFixed(1) || "—"}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Loan Duration
                  </span>
                  <span className="font-semibold">
                    {loanElgibility.duration || "—"} days
                  </span>
                </div>
              </div>

              <Button
                onClick={() => router.push("/borrow")}
                className="w-full gradient-button py-6"
              >
                Apply for Loan
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {hasActiveLoan ? (
              <ActiveLoanCard />
            ) : (
              <div className="glass-card glass-card-hover p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold gradient-text">
                      Loan Eligibility
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Based on your credit score
                    </p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary opacity-50" />
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-6 border border-primary/20">
                  <div className="text-sm text-muted-foreground mb-2">
                    Maximum Loan Amount
                  </div>
                  <div className="text-4xl font-bold gradient-text glow-sm">
                    {loanElgibility.loanLimit?.toFixed(2) || "0.00"} sBTC
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 rounded-xl bg-muted/20">
                    <span className="text-sm">Total Repayment</span>
                    <span className="font-semibold">
                      {loanElgibility.loanLimit && loanElgibility.interestRate
                        ? (
                            loanElgibility.loanLimit *
                            (1 + loanElgibility.interestRate / 100)
                          ).toFixed(2)
                        : "—"}{" "}
                      sBTC
                    </span>
                  </div>
                </div>

                <Button
                  onClick={() => router.push("/borrow")}
                  variant="outline"
                  className="w-full py-6 border-primary/20 hover:bg-primary/10"
                >
                  View Details
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>

          <div className="glass-card p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold gradient-text">
                Credit Score Breakdown
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Factors affecting your borrowing power
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Repayment History</span>
                  <span className="text-sm font-mono">
                    {Math.floor(repaymentScore())} / 700
                  </span>
                </div>
                <Progress
                  value={(Math.floor(repaymentScore()) / 700) * 100}
                  className="h-3"
                />
                <p className="text-xs text-muted-foreground">
                  {onTimeLoans} on-time payments out of {totalLoans} total loans
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">On-chain Activity</span>
                  <span className="text-sm font-mono">
                    {creditScore ? creditScore - Math.floor(repaymentScore()) : 0} / 300
                  </span>
                </div>
                <Progress
                  value={creditScore ? ((creditScore - Math.floor(repaymentScore())) / 300) * 100 : 0}
                  className="h-3"
                />
                <p className="text-xs text-muted-foreground">
                  Based on transaction history and wallet activity
                </p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="lender" className="space-y-6 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card glass-card-hover p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold gradient-text">
                    Pool Statistics
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Current lending pool data
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-primary opacity-50" />
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-2xl p-6 border border-primary/20">
                <div className="text-sm text-muted-foreground mb-2">
                  Current APY
                </div>
                <div className={`text-5xl font-bold glow-sm ${poolApy > 0 ? "text-green-500" : "text-red-500"}`}>
                  {poolApy > 0 ? "+" : ""}{poolApy.toFixed(2)}%
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-xl bg-muted/20">
                  <span className="text-sm">Total Pool Size</span>
                  <span className="font-semibold">
                    {poolSize.toFixed(2)} sBTC
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-muted/20">
                  <span className="text-sm">Your Position</span>
                  <span className="font-semibold">
                    {lenderBalance.toFixed(2)} sBTC
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 rounded-xl bg-muted/20">
                  <span className="text-sm">Your Share</span>
                  <span className="font-semibold">
                    {((lenderBalance / (poolSize || 1)) * 100).toFixed(2)}%
                  </span>
                </div>
              </div>

              <Button
                onClick={() => router.push("/lend")}
                className="w-full gradient-button py-6"
              >
                Manage Deposits
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {depositAmount > 0 ? (
              <WithdrawTab
                depositAmount={depositAmount}
                onWithdraw={handleWithdraw}
                depositPoolBalance={lenderPoolBalance}
              />
            ) : (
              <div className="glass-card glass-card-hover p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold gradient-text">
                      Your Earnings
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Performance overview
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-primary opacity-50" />
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-transparent rounded-2xl p-6 border border-green-500/20">
                  <div className="text-sm text-muted-foreground mb-2">
                    Current Earnings
                  </div>
                  <div className={`text-4xl font-bold glow-sm ${lenderPoolBalance > lenderBalance ? "text-green-500" : "text-red-500"}`}>
                    {lenderPoolBalance > lenderBalance ? (
                      <ArrowUpRight className="w-6 h-6 inline" />
                    ) : (
                      <ArrowDownRight className="w-6 h-6 inline" />
                    )}
                    {(lenderPoolBalance - lenderBalance).toFixed(4)} sBTC
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 rounded-xl bg-muted/20">
                    <span className="text-sm">Time in Pool</span>
                    <span className="font-semibold">
                      {Math.round(timeInPool)} days
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-xl bg-muted/20">
                    <span className="text-sm">Days Until Unlock</span>
                    <span className="font-semibold">
                      {unlockBlock > currentBlockHeight
                        ? Math.round((timePerBlock * (unlockBlock - currentBlockHeight)) / (60 * 60 * 24))
                        : 0}{" "}
                      days
                    </span>
                  </div>
                </div>

                <Button
                  onClick={() => router.push("/lend")}
                  variant="outline"
                  className="w-full py-6 border-primary/20 hover:bg-primary/10"
                >
                  Make a Deposit
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
