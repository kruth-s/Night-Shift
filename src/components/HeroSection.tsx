"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Plus,
  Star,
  Timer,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { FutureAGILogo, SonarLogo, WeMakeDevsLogo } from "./BrandLogos";
import { LiveRainCanvas } from "./LiveRainCanvas";
import { PixelSkyline } from "./PixelSkyline";

interface HeroSectionProps {
  isRegistered: boolean;
  onToggleRegister: () => void;
  onStarOmega: () => void;
  omegaStarred: boolean;
}

type SubTab = "overview" | "judges" | "schedule" | "rules" | "resources";

const SUB_TABS: { id: SubTab; label: string }[] = [
  { id: "overview", label: "OVERVIEW" },
  { id: "judges", label: "JUDGES" },
  { id: "schedule", label: "SCHEDULE" },
  { id: "rules", label: "RULES" },
  { id: "resources", label: "RESOURCES" },
];

const TAB_SUMMARIES: Record<
  Exclude<SubTab, "overview">,
  { title: string; items: string[] }
> = {
  judges: {
    title: "Judges & Mentors",
    items: [
      "WeMakeDevs, Sonar & Future AGI engineering leads.",
      "Scored on Tirion & SonarQube quality, Omega durability, and Morning Report clarity.",
    ],
  },
  schedule: {
    title: "Schedule (IST)",
    items: [
      "Dec 17, 12:01 AM — Hacking starts & Discord channels open.",
      "Dec 19–21 — Mentor workshops & office hours for Tirion / Omega.",
      "Dec 23, 11:59 PM — Submissions close (winners announced early Jan 2027).",
    ],
  },
  rules: {
    title: "Hackathon Rules",
    items: [
      "Open globally — solo or teams of up to 4 members.",
      "Public GitHub repo (OSS license) + passing SonarQube Cloud quality gate.",
      "6-hour unattended run log, crash-resume proof, and ≤ 3-min demo video.",
    ],
  },
  resources: {
    title: "Starter Resources",
    items: [
      "Tirion CLI quickstart & SonarQube Cloud OSS quality gate setup.",
      "Omega runtime docs: @future-agi/omega-core, sdk & memory.",
      "WeMakeDevs Discord #night-shift channel for teammates & mentor help.",
    ],
  },
};

const COUNTDOWN_ISO = "2026-12-23T18:29:00Z";
const COUNTDOWN_TARGET = new Date(COUNTDOWN_ISO).getTime();

interface TimeParts {
  days: number;
  hours: number;
  ended: boolean;
}

function getTimeParts(): TimeParts {
  const diff = COUNTDOWN_TARGET - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, ended: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  return { days, hours, ended: false };
}

export function HeroSection({
  isRegistered,
  onToggleRegister,
}: HeroSectionProps) {
  const [time, setTime] = useState<TimeParts | null>(null);
  const [activeTab, setActiveTab] = useState<SubTab>("overview");
  const [teamOpen, setTeamOpen] = useState(false);
  const [teamName, setTeamName] = useState("Night Owls");
  const [emailInput, setEmailInput] = useState("");
  const [members, setMembers] = useState<string[]>(["kruthik@wemakedevs.org"]);
  const [teamSaved, setTeamSaved] = useState(false);

  useEffect(() => {
    setTime(getTimeParts());
    const id = window.setInterval(() => {
      setTime(getTimeParts());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleAddMember = () => {
    const trimmed = emailInput.trim();
    if (!trimmed || members.length >= 4 || members.includes(trimmed)) return;
    setMembers((prev) => [...prev, trimmed]);
    setEmailInput("");
    setTeamSaved(false);
  };

  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col bg-[#06030D]">
      {/* Exact pasted hero <section> */}
      <section className="relative isolate flex-1 overflow-hidden border-b border-border bg-gradient-to-b from-[oklch(0.09_0.03_292)] via-[oklch(0.12_0.05_295)] to-[oklch(0.17_0.08_305)]">
        {/* Crisp subtle background grid */}
        <div className="hero-grid-overlay pointer-events-none absolute inset-0 z-0 opacity-70" />

        {/* Full towering pixel-art skyline behind hero */}
        <PixelSkyline />

        <div className="mx-auto box-border w-[1300px] max-w-full border-x-0 border-border px-5 pt-10 pb-20 max-2xl:w-[1300px] max-xl:w-[980px] max-lg:w-full max-md:w-full max-sm:w-full md:pt-12 md:pb-20 lg:px-16">
          {/* Top row: sponsor badge left + stats/countdown pills right */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <div className="inline-flex flex-wrap items-center gap-2.5 font-sans text-xs text-slate-200">
              <span className="inline-flex items-center">
                <WeMakeDevsLogo className="h-[19px] w-[19px]" />
                <span className="sr-only">WeMakeDevs</span>
              </span>
              <span className="font-mono text-[11px] text-slate-500">×</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <SonarLogo className="h-3.5 w-3.5" />
                <span>Sonar</span>
              </span>
              <span className="font-mono text-[11px] text-slate-500">×</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <FutureAGILogo className="h-3.5 w-3.5" />
                <span>Future AGI</span>
              </span>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div className="flex w-fit flex-wrap gap-px border border-white/15 bg-white/15 font-mono text-[0.7rem] tracking-wider uppercase">
                <span className="flex grow items-center gap-2 bg-[oklch(0.1_0.03_292/0.82)] px-3 py-1.5 backdrop-blur-sm">
                  <Users
                    className="size-3 text-theme-12-light"
                    aria-hidden="true"
                  />
                  4,073 registered
                </span>
                <span className="flex grow items-center gap-2 bg-[oklch(0.1_0.03_292/0.82)] px-3 py-1.5 backdrop-blur-sm">
                  <Calendar
                    className="size-3 text-theme-12-light"
                    aria-hidden="true"
                  />
                  Dec 17–23, 2026 · Online
                </span>
              </div>

              <p className="flex w-fit items-center gap-2 rounded-none border border-theme-12/40 bg-[oklch(0.1_0.03_292/0.82)] px-3 py-2 font-mono text-xs tracking-wider text-muted-foreground uppercase backdrop-blur-sm">
                <Timer
                  className="size-3.5 shrink-0 text-theme-12-light"
                  aria-hidden="true"
                />
                <span>
                  Ends in{" "}
                  <time
                    className="font-medium text-theme-12-light tabular-nums"
                    dateTime={COUNTDOWN_ISO}
                  >
                    {time
                      ? time.ended
                        ? "ended"
                        : `${time.days} ${time.days === 1 ? "day" : "days"}, ${time.hours} ${time.hours === 1 ? "hour" : "hours"}`
                      : "4 days, 0 hours"}
                  </time>
                </span>
              </p>
            </div>
          </div>

          {/* Main 2-column grid matching exact layout */}
          <div className="mt-12 flex flex-col gap-12 xl:grid xl:grid-cols-[minmax(0,1fr)_440px] xl:items-start xl:gap-14">
            {/* LEFT COLUMN: neon NIGHT SHIFT + hero card */}
            <div className="min-w-0">
              <h1
                aria-label="Night Shift"
                data-rain-text="true"
                className="select-none font-[family-name:var(--font-night-display)] text-[clamp(3.75rem,19vw,9rem)] font-bold leading-[0.92] tracking-[0.03em]"
              >
                <span
                  aria-hidden="true"
                  data-rain-color="255,110,220"
                  className="ns-tube ns-pink block w-fit whitespace-nowrap"
                >
                  <span>N</span>
                  <span>I</span>
                  <span className="animate-neon-flicker motion-reduce:animate-none [animation-duration:8.9s] [animation-delay:-3.1s]">
                    G
                  </span>
                  <span>H</span>
                  <span>T</span>
                  <span
                    data-rain-baseline="true"
                    className="inline-block size-0"
                  ></span>
                </span>
                <span
                  aria-hidden="true"
                  data-rain-color="110,235,255"
                  className="ns-tube ns-cyan block w-fit whitespace-nowrap"
                >
                  <span>S</span>
                  <span>H</span>
                  <span>I</span>
                  <span className="animate-neon-flicker motion-reduce:animate-none">
                    F
                  </span>
                  <span>T</span>
                  <span
                    data-rain-baseline="true"
                    className="inline-block size-0"
                  ></span>
                </span>
              </h1>

              <div
                data-rain-ledge="true"
                className="relative z-20 mt-10 max-w-2xl border border-white/15 bg-[oklch(0.1_0.03_292/0.82)] p-5 backdrop-blur-sm md:p-7"
              >
                <p className="font-[family-name:var(--font-night-display)] text-2xl font-semibold leading-[120%] text-balance md:text-3xl">
                  Build AI agents that work while you sleep
                </p>
                <p className="mt-2 font-medium text-theme-12-light">
                  Built for platform engineers, SREs and developers, and open to
                  everyone.
                </p>
                <p className="mt-4 text-pretty leading-[170%] text-foreground/90">
                  Build a small team of AI agents that takes care of a boring
                  developer job overnight. Write it with Tirion, Sonar&apos;s
                  coding agent, run it on Omega, Future AGI&apos;s agent
                  framework, and wake up to code that&apos;s checked and holds
                  up.
                </p>
                <p className="mt-3 text-sm leading-[170%] text-foreground/90">
                  This hackathon is sponsored by Sonar and Future AGI.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    tabIndex={0}
                    data-slot="button"
                    data-disabled=""
                    disabled
                    className="group/button relative inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-12-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent bg-clip-padding px-6 text-base font-medium whitespace-nowrap text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 outline-none select-none hover:bg-theme-12-dark hover:text-foreground hover:shadow-[0_3px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
                  >
                    <span>Registered</span>
                  </button>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    role="button"
                    tabIndex={0}
                    data-slot="button"
                    href="https://fandf.co/4fYVui1"
                    className="group/button relative inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background bg-clip-padding px-5 text-base font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.07)] transition-all outline-none select-none hover:bg-muted hover:text-foreground hover:shadow-[0_2px_5px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.1)] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 active:shadow-none"
                  >
                    <span>Get Tirion</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    role="button"
                    tabIndex={0}
                    data-slot="button"
                    href="https://github.com/future-agi/omega"
                    className="group/button relative inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background bg-clip-padding px-5 text-base font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.07)] transition-all outline-none select-none hover:bg-muted hover:text-foreground hover:shadow-[0_2px_5px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.1)] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 active:shadow-none"
                  >
                    <Star
                      className="size-4 shrink-0 text-theme-12-light"
                      aria-hidden="true"
                    />
                    <span>Star Omega on GitHub</span>
                  </a>
                </div>
                <dl className="mt-7 grid gap-x-6 gap-y-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[0.7rem] tracking-wider text-theme-12-light uppercase">
                      Hacking starts
                    </dt>
                    <dd className="mt-1 text-sm text-foreground/90">
                      Thu, Dec 17, 12:01 AM IST
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.7rem] tracking-wider text-theme-12-light uppercase">
                      Submissions close
                    </dt>
                    <dd className="mt-1 text-sm text-foreground/90">
                      Wed, Dec 23, 11:59 PM IST
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* RIGHT COLUMN: 440px REGISTERED card with rain-ledge collision */}
            <div
              className="relative z-20 w-full max-w-[440px]"
              data-rain-ledge="true"
            >
              <section className="border border-border bg-atmosphere-flat p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-theme-2-light uppercase">
                    <Check
                      className="size-[15px] shrink-0"
                      aria-hidden="true"
                    />
                    {isRegistered ? "Registered" : "Open to join"}
                  </p>
                </div>
                <p className="mt-3 text-sm text-pretty text-muted-foreground">
                  Join solo or start a team of up to 4 people and invite the
                  rest by email, or wait for someone to invite you.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 *:w-full">
                  <button
                    type="button"
                    tabIndex={0}
                    data-slot="button"
                    onClick={() => {
                      if (!isRegistered) onToggleRegister();
                      setTeamOpen(true);
                    }}
                    className="group/button relative inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-2-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent bg-clip-padding px-[14px] text-sm font-medium whitespace-nowrap text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 outline-none select-none hover:bg-theme-2-dark hover:text-foreground hover:shadow-[0_3px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 active:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] disabled:pointer-events-none disabled:opacity-50"
                  >
                    Start a team
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Full-hero live rain & neon splashes canvas */}
        <LiveRainCanvas />
      </section>

      {/* Bottom full-width sub-navigation bar sitting right BELOW the full pixel skyline */}
      <div className="relative z-20 w-full border-t border-white/[0.09] bg-[#06030D]">
        {activeTab !== "overview" && (
          <div className="border-b border-white/[0.08] bg-[#090614]">
            <div className="mx-auto flex w-[1300px] max-w-full flex-col gap-2 px-5 py-3 max-xl:w-[980px] max-lg:w-full sm:flex-row sm:items-center sm:justify-between lg:px-16">
              <div className="space-y-1">
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#FACC15] uppercase">
                  {TAB_SUMMARIES[activeTab].title}
                </div>
                <ul className="flex flex-wrap gap-x-5 gap-y-1 font-sans text-[11.5px] text-slate-200">
                  {TAB_SUMMARIES[activeTab].items.map((line) => (
                    <li key={line} className="flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-[#38BDF8]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className="w-fit shrink-0 rounded-[3px] border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300 hover:border-white/30 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}

        <div className="mx-auto w-[1300px] max-w-full px-5 max-xl:w-[980px] max-lg:w-full lg:px-16">
          <div
            className="flex items-center gap-1 overflow-x-auto sm:gap-2"
            role="tablist"
            aria-label="Night Shift navigation tabs"
          >
            {SUB_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative shrink-0 px-3.5 py-3 font-mono text-[10px] font-medium tracking-[0.13em] transition-colors sm:px-4 ${
                    isActive
                      ? "text-[#FACC15]"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FACC15] shadow-[0_0_10px_rgba(250,204,21,0.85)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightweight Start a team modal */}
      {teamOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
          onClick={() => setTeamOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[3px] border border-white/15 bg-[#0B0718] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#FACC15]/35 bg-[#FACC15]/10">
                  <Users className="h-4 w-4 text-[#FACC15]" />
                </div>
                <div>
                  <h3
                    id="team-modal-title"
                    className="font-sans text-base font-bold text-white"
                  >
                    Start a team
                  </h3>
                  <p className="font-mono text-[9.5px] tracking-wider text-slate-400 uppercase">
                    Up to 4 members
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTeamOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="ns-team-name"
                  className="font-mono text-[10px] tracking-wider text-slate-300 uppercase"
                >
                  Team name
                </label>
                <input
                  id="ns-team-name"
                  type="text"
                  value={teamName}
                  onChange={(e) => {
                    setTeamName(e.target.value);
                    setTeamSaved(false);
                  }}
                  className="mt-1 w-full rounded-[3px] border border-white/15 bg-[#06030D] px-3 py-2 font-sans text-xs text-white outline-none focus:border-[#FACC15]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="ns-invite-email"
                    className="font-mono text-[10px] tracking-wider text-slate-300 uppercase"
                  >
                    Invite by email
                  </label>
                  <span className="font-mono text-[10px] text-slate-400">
                    {members.length}/4
                  </span>
                </div>
                <div className="mt-1 flex gap-2">
                  <input
                    id="ns-invite-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddMember();
                      }
                    }}
                    disabled={members.length >= 4}
                    placeholder="teammate@email.com"
                    className="flex-1 rounded-[3px] border border-white/15 bg-[#06030D] px-3 py-2 font-sans text-xs text-white outline-none focus:border-[#FACC15] disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={handleAddMember}
                    disabled={members.length >= 4}
                    className="inline-flex items-center gap-1 rounded-[3px] border border-white/15 bg-white/10 px-3 py-2 font-mono text-[11px] text-white hover:bg-white/15 disabled:opacity-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  {members.map((email, idx) => (
                    <div
                      key={email}
                      className="flex items-center justify-between rounded-[3px] border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px]"
                    >
                      <span className="truncate text-slate-200">{email}</span>
                      {idx === 0 ? (
                        <span className="ml-2 text-[9.5px] text-emerald-400">
                          LEAD
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setMembers((prev) => prev.filter((m) => m !== email))
                          }
                          className="ml-2 text-slate-500 hover:text-rose-400"
                          aria-label={`Remove ${email}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTeamSaved(true)}
                className="w-full rounded-[3px] bg-[#FACC15] px-4 py-2 font-sans text-xs font-bold text-[#070412] hover:bg-amber-300"
              >
                {teamSaved
                  ? "Team saved & invites queued!"
                  : "Save team & send invites"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
