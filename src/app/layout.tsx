import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { SpecProvider } from "@/context/SpecContext";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni-moda",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURA | Premium Architectural Sanitaryware & Curation",
  description: "Curating the world's most prestigious luxury architectural bathroom fixtures and smart toilets through the lens of artificial intelligence.",
  keywords: ["sanitaryware", "luxury bathroom", "smart toilet", "AURA", "Jaquar", "TOTO", "Hindware", "Gupta Enterprise"],
  authors: [{ name: "Gupta Enterprise" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoniModa.variable} ${manrope.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-on-surface overflow-x-hidden">
        <SpecProvider>
          {children}
        </SpecProvider>
      </body>
    </html>
  );
}
