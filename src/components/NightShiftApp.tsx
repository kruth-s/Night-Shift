"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";

export function NightShiftApp() {
  const [isRegistered, setIsRegistered] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [omegaStarred, setOmegaStarred] = useState(false);

  const handleNavigateSection = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#06030D] text-[#F4F3FA]">
      <Navbar
        isRegistered={isRegistered}
        onToggleRegister={() => setIsRegistered((prev) => !prev)}
        isSignedIn={isSignedIn}
        onToggleSignIn={() => setIsSignedIn((prev) => !prev)}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        <HeroSection
          isRegistered={isRegistered}
          onToggleRegister={() => setIsRegistered((prev) => !prev)}
          onStarOmega={() => setOmegaStarred((prev) => !prev)}
          omegaStarred={omegaStarred}
        />
      </main>
    </div>
  );
}
