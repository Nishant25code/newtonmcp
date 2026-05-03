import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar, MobileNav } from "@/components/sidebar";
import { Header } from "@/components/header";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "NewtonPilot - Your AI-powered co-pilot",
  description: "Your AI-powered co-pilot for Newton School — plan smarter, rank higher.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-amber-500/30">
        <Sidebar />
        <Header />
        <main className="flex-1 md:ml-64 p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </main>
        <MobileNav />
      </body>
    </html>
  );
}
