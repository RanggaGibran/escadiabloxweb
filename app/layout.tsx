import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ReactNode } from "react";
import { NavBar } from "@/components/NavBar";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Escadia • Leaderboard Portal",
  description: "Modern economy dashboard for EscadiaBlox with live leaderboards"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fontSans.variable} shell-background`}>
        <div className="shell-grid">
          <div className="shell-orb shell-orb--one" aria-hidden />
          <div className="shell-orb shell-orb--two" aria-hidden />
          <div className="shell-noise" aria-hidden />
        </div>
        <div className="shell-content">
          <div className="shell-blur" aria-hidden />
          <NavBar />
          {children}
        </div>
      </body>
    </html>
  );
}
