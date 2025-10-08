import type { Metadata } from "next";
import { ModernDashboard } from "@/components/modern-dashboard";

export const metadata: Metadata = {
  title: "Dashboard | BareBTC Lending",
  description: "Your BareBTC lending dashboard",
};

export default function Home() {
  return <ModernDashboard />;
}
