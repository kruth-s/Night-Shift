"use client";

import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { WeMakeDevsLogo } from "./BrandLogos";

const NAV_LINKS = [
  { label: "Challenge", href: "#challenge" },
  { label: "Prizes", href: "#prizes" },
  { label: "Get Started", href: "#get-started" },
  { label: "Judging", href: "#judging" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Resources", href: "https://www.wemakedevs.org/hackathons/nightshift/resources", external: true },
  { label: "FAQ", href: "#faq" },
];

interface NavbarProps {
  onNavigateSection: (href: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    external?: boolean
  ) => {
    if (external) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <header className="sticky top-0 z-50">
      <nav className="sticky top-0 z-50 border-b border-border bg-background/50 backdrop-blur-lg transition-colors supports-[backdrop-filter]:bg-background/40">
        <div className="mx-auto box-border w-[1300px] max-w-full border-x-0 border-border px-5 max-2xl:w-[1300px] max-xl:w-[980px] max-lg:w-full max-md:w-full max-sm:w-full lg:px-16">
          <div className="flex h-14 items-center justify-between">
            <div className="flex min-w-0 items-center gap-10">
              <a
                className="flex shrink-0 items-center gap-2.5 text-lg font-semibold"
                href="#top"
                onClick={(e) => handleLinkClick(e, "#top")}
                aria-label="WeMakeDevs"
              >
                <WeMakeDevsLogo className="h-8 w-8" />
              </a>

              <div className="hidden min-w-0 flex-nowrap items-center gap-6 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] md:mr-6 md:flex [&::-webkit-scrollbar]:hidden">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    onClick={(e) =>
                      handleLinkClick(e, link.href, link.external)
                    }
                    className="shrink-0 font-mono text-sm tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-3 md:flex">
                <a
                  role="button"
                  tabIndex={0}
                  data-slot="button"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.wemakedevs.org/hackathons/nightshift/submit"
                  className="group/button relative inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-12-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 outline-none select-none hover:bg-theme-12-dark hover:text-foreground hover:shadow-[0_3px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)]"
                >
                  Submit your project
                </a>
              </div>

              <button
                type="button"
                aria-label="Account menu"
                className="group/button relative inline-flex h-8 shrink-0 items-center justify-center gap-2 rounded-sm border border-transparent pr-2 pl-1 text-sm font-medium whitespace-nowrap transition-all outline-none select-none hover:bg-muted hover:text-foreground"
              >
                <span className="relative flex size-6 shrink-0 rounded-full border border-border select-none">
                  <span className="flex aspect-square size-full items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 font-mono text-[10px] font-bold text-white">
                    KS
                  </span>
                </span>
                <span className="hidden max-w-32 truncate sm:inline">
                  Kruthik S
                </span>
                <ChevronDown
                  className="size-3.5 text-muted-foreground"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-sm border border-border bg-background shadow-[0_1px_2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.07)] transition-all hover:bg-muted hover:text-foreground md:hidden"
              >
                {mobileOpen ? (
                  <X className="size-4" aria-hidden="true" />
                ) : (
                  <Menu className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-200 md:hidden ${
              mobileOpen ? "max-h-[420px] pb-4" : "max-h-0"
            }`}
          >
            <div className="mt-2 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={(e) => handleLinkClick(e, link.href, link.external)}
                  className="text-center font-mono text-sm tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                role="button"
                tabIndex={0}
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.wemakedevs.org/hackathons/nightshift/submit"
                className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-12-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent px-2.5 text-sm font-medium text-background transition-all duration-300 hover:bg-theme-12-dark hover:text-foreground"
              >
                Submit your project
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
