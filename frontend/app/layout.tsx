import type { Metadata } from "next";
import "./globals.css";
import QueryProvider from "./QueryProvider";
import { Toaster } from "sonner";



export const metadata: Metadata = {
  title: "Codeloy — Командная разработка для джунов",
  description:
    "Платформа, где тимлиды создают учебные проекты, а разработчики получают реальный командный опыт",
  keywords: "разработка, IT, обучение, проекты, командная работа",
  authors: [{ name: "Codeloy" }],
  openGraph: {
    title: "Codeloy",
    description: "Командная разработка для джунов",
    url: "https://teamup.dev",
    siteName: "Codeloy",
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
      <body className=" text-foreground font-sans min-h-screen flex flex-col">
        <QueryProvider>
          {children}
          <Toaster position="bottom-right" richColors duration={3000} />
        </QueryProvider>
      </body>
    </html>
  );
}
