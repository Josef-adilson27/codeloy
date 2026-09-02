// app/layout.tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import QueryProvider from "./QueryProvider";
import { Toaster } from "sonner";



export const metadata: Metadata = {
  title: "TeamUp Dev — Командная разработка для джунов",
  description:
    "Платформа, где тимлиды создают учебные проекты, а разработчики получают реальный командный опыт",
  keywords: "разработка, IT, обучение, проекты, командная работа",
  authors: [{ name: "TeamUp Dev" }],
  openGraph: {
    title: "TeamUp Dev",
    description: "Командная разработка для джунов",
    url: "https://teamup.dev",
    siteName: "TeamUp Dev",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TeamUp Dev",
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={` antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground font-sans min-h-screen flex flex-col">
        <QueryProvider>
          {children}
          <Toaster position="bottom-right" richColors duration={3000} />
        </QueryProvider>
      </body>
    </html>
  );
}
