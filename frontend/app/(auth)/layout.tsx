"use client";
import { ReactNode } from "react";
import SideRays from "./SideRays";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Фон с лучами — на всю страницу */}

      <div className="absolute inset-0 w-full h-full -z-10">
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
          opacity={0.7}
        />
      </div>

      {/* Затемнение для читаемости */}
      <div className="absolute inset-0 bg-black/40 -z-10" />

      {/* Контент */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6">
        {children}
      </div>
    </div>
  );
}
