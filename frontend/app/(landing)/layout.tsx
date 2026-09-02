import { Header } from "@/components/landing/shared/Header";
import { Footer } from "@/components/landing/shared/Footer";

export default function LandingLayout({ children}: { children: React.ReactNode}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header/>
      <main className="flex-1">{children}</main>
      <Footer/>
    </div>
  );
}