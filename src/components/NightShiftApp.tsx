"use client";

import React from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PageSections } from "./PageSections";
import { Footer } from "./Footer";

export function NightShiftApp() {
  const handleNavigateSection = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="night-shift isolate min-h-svh bg-background text-foreground">
      <main className="relative">
        <Navbar onNavigateSection={handleNavigateSection} />
        <HeroSection />
        <PageSections />
        <Footer />
      </main>
    </div>
  );
}
