import { Outlet } from "react-router";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { ScrollProgress } from "@/app/components/ScrollProgress";
import { Toaster } from "sonner";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-[#FDFBF7]" style={{ fontFamily: 'var(--font-family-sans)' }}>
      <Navbar />
      <ScrollProgress />
      <Outlet />
      <Footer />
      <Toaster theme="light" position="top-center" richColors />
    </div>
  );
}
