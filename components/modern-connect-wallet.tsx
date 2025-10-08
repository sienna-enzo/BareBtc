"use client";

import { useState } from "react";
import { Wallet, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/use-wallet";
import { useToast } from "@/hooks/use-toast";

export function ModernConnectWallet() {
  const { connectToWallet, connecting } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await connectToWallet();
    } catch (error: any) {
      toast({
        title: "Connection Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const features = [
    {
      icon: Shield,
      title: "Secure",
      description: "Non-custodial and fully secure",
    },
    {
      icon: Zap,
      title: "Fast",
      description: "Lightning-fast transactions",
    },
    {
      icon: Wallet,
      title: "Decentralized",
      description: "Your keys, your crypto",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="glass-card p-12 text-center space-y-8 fade-in">
          <div className="space-y-4">
            <div className="inline-flex p-6 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 mb-4">
              <Wallet className="w-16 h-16 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold gradient-text glow-md">
              Welcome to BareBTC
            </h1>

            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Connect your Stacks wallet to start borrowing and lending sBTC
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 space-y-3 fade-in"
                style={{ animationDelay: `${index * 0.1}s` } as any}
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <Button
              onClick={handleConnect}
              disabled={connecting || isConnecting}
              className="gradient-button w-full md:w-auto px-12 py-6 text-lg"
            >
              {connecting || isConnecting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="w-5 h-5 mr-2" />
                  Connect Wallet
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground">
              Supports Hiro, Xverse, and Leather wallets
            </p>
          </div>

          <div className="pt-8 border-t border-white/5">
            <p className="text-xs text-muted-foreground">
              By connecting, you agree to our{" "}
              <a href="/terms" className="text-primary hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground fade-in" style={{ animationDelay: "0.4s" } as any}>
          <p>Powered by Stacks blockchain</p>
        </div>
      </div>
    </div>
  );
}
