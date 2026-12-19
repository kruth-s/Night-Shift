import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Night Shift: Build AI agents that work while you sleep | WeMakeDevs",
  description:
    "An online hackathon, December 17 to 23, 2026 (IST), sponsored by Sonar and Future AGI. Build a small team of AI agents that takes care of a boring developer job overnight. Write it with Tirion, run it on Omega. $5,000 in prizes, plus AirPods 5, a Keychron keyboard and an Apple HomeView draw.",
  keywords: [
    "hackathon",
    "AI agents",
    "Tirion",
    "Sonar",
    "SonarQube",
    "Omega",
    "Future AGI",
    "online hackathon",
    "WeMakeDevs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans night-shift">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-foreground selection:bg-theme-12-light/30 selection:text-theme-12-light">
        {children}
      </body>
    </html>
  );
}
