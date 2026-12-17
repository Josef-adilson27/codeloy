"use client";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import SideRays from "../(auth)/SideRays";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="">
      <div className="fixed inset-0 w-full -z-10">
        <SideRays
          speed={0.8}
          rayColor1="#ffff"
          rayColor2="#06B6D4"
          intensity={2}
          spread={2}
          origin="top-left"
          tilt={10}
          saturation={1.5}
          blend={0.02}
          falloff={1}
          opacity={0.6}
        />
      </div>

      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
