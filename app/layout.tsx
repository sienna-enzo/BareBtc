import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { MobileNavbar } from "@/components/mobile-navbar";
import { Toaster } from "@/components/ui/toaster";
import { WalletProvider } from "@/hooks/use-wallet";
import { AnimatedBackground } from "@/components/animated-background";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BareBTC | DeFi Lending Platform",
  description: "Decentralized lending platform for Bitcoin. Borrow and lend sBTC with dynamic credit scores on the Stacks blockchain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <meta name="viewport" content="width=device-width" />
      <body className={inter.className}>
        <WalletProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            forcedTheme="dark"
          >
            <SidebarProvider>
              <div className="flex min-h-screen min-w-full relative">
                <div className="gradient-mesh-bg" />
                <div className="grid-pattern fixed inset-0 z-[1]" />
                <AnimatedBackground />

                <AppSidebar />

                <main className="flex-1 relative z-10">
                  <MobileNavbar />
                  <div className="md:pt-0 pt-16">{children}</div>
                </main>
              </div>
              <Toaster />
            </SidebarProvider>
          </ThemeProvider>
        </WalletProvider>
      </body>
    </html>
  );
}
