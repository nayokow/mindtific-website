import { Outlet } from "react-router";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { ScrollProgress } from "@/app/components/ScrollProgress";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-[#FDFBF7]" style={{ fontFamily: 'var(--font-family-sans)' }}>
      <Navbar />
      <ScrollProgress />
      <Outlet />
      <Footer />
    </div>
  );
}
