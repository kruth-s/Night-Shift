"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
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

export function HeroSection() {
  const [time, setTime] = useState<TimeParts | null>(null);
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
    <>
      <section
        id="top"
        className="relative isolate overflow-hidden border-b border-border bg-gradient-to-b from-[oklch(0.09_0.03_292)] via-[oklch(0.12_0.05_295)] to-[oklch(0.17_0.08_305)]"
      >
        {/* Subtle 40px background grid */}
        <div className="hero-grid-overlay pointer-events-none absolute inset-0 z-0 opacity-70" />

        {/* Full towering pixel-art neon skyline behind hero */}
        <PixelSkyline />

        <div className="mx-auto box-border w-[1300px] max-w-full border-x-0 border-border px-5 pt-10 pb-20 max-2xl:w-[1300px] max-xl:w-[980px] max-lg:w-full max-md:w-full max-sm:w-full md:pt-12 md:pb-20 lg:px-16">
          {/* Top row: sponsor logos left + stats/countdown pills right */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <WeMakeDevsLogo className="h-8 w-8" />
              <X
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-2 font-sans text-lg font-semibold text-white">
                <SonarLogo className="h-6 w-6" />
                <span>Sonar</span>
              </span>
              <X
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-2 font-sans text-base font-semibold text-white">
                <FutureAGILogo className="h-5 w-5" />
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
                  4,076 registered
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

          {/* Exact 2-column grid */}
          <div className="mt-12 flex flex-col gap-12 xl:grid xl:grid-cols-[minmax(0,1fr)_440px] xl:items-start xl:gap-14">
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
                  <a
                    role="button"
                    tabIndex={0}
                    data-slot="button"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.wemakedevs.org/hackathons/nightshift/submit"
                    className="group/button relative inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-12-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent bg-clip-padding px-6 text-base font-medium whitespace-nowrap text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 outline-none select-none hover:bg-theme-12-dark hover:text-foreground hover:shadow-[0_3px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)]"
                  >
                    <span>Submit your project</span>
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    role="button"
                    tabIndex={0}
                    data-slot="button"
                    href="https://fandf.co/4fYVui1"
                    className="group/button relative inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background bg-clip-padding px-5 text-base font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.07)] transition-all outline-none select-none hover:bg-muted hover:text-foreground hover:shadow-[0_2px_5px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.1)]"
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
                    className="group/button relative inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background bg-clip-padding px-5 text-base font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.07)] transition-all outline-none select-none hover:bg-muted hover:text-foreground hover:shadow-[0_2px_5px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.1)]"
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
                    Registered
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
                    onClick={() => setTeamOpen(true)}
                    className="group/button relative inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-2-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent bg-clip-padding px-[14px] text-sm font-medium whitespace-nowrap text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 outline-none select-none hover:bg-theme-2-dark hover:text-foreground hover:shadow-[0_3px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)]"
                  >
                    Start a team
                  </button>
                  <a
                    role="button"
                    tabIndex={0}
                    data-slot="button"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.wemakedevs.org/hackathons/nightshift/submit"
                    className="group/button relative inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background bg-clip-padding px-[14px] text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.07)] transition-all outline-none select-none hover:bg-muted hover:text-foreground hover:shadow-[0_2px_5px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.1)]"
                  >
                    Submit project
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Full-hero live rain & neon splashes canvas */}
        <LiveRainCanvas />
      </section>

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
            className="w-full max-w-md rounded-sm border border-border bg-background p-6 shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-theme-12-light/35 bg-theme-12-light/10">
                  <Users className="h-4 w-4 text-theme-12-light" />
                </div>
                <div>
                  <h3
                    id="team-modal-title"
                    className="font-sans text-base font-bold text-foreground"
                  >
                    Start a team
                  </h3>
                  <p className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                    Up to 4 members
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTeamOpen(false)}
                className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="ns-team-name"
                  className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase"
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
                  className="mt-1 w-full rounded-sm border border-border bg-atmosphere-flat px-3 py-2 text-xs text-foreground outline-none focus:border-theme-12-light"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="ns-invite-email"
                    className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase"
                  >
                    Invite by email
                  </label>
                  <span className="font-mono text-[10px] text-muted-foreground">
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
                    className="flex-1 rounded-sm border border-border bg-atmosphere-flat px-3 py-2 text-xs text-foreground outline-none focus:border-theme-12-light disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={handleAddMember}
                    disabled={members.length >= 4}
                    className="inline-flex items-center gap-1 rounded-sm border border-border bg-muted px-3 py-2 font-mono text-[11px] text-foreground hover:bg-white/15 disabled:opacity-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  {members.map((email, idx) => (
                    <div
                      key={email}
                      className="flex items-center justify-between rounded-sm border border-border bg-atmosphere-flat px-2.5 py-1.5 font-mono text-[11px]"
                    >
                      <span className="truncate text-foreground/90">
                        {email}
                      </span>
                      {idx === 0 ? (
                        <span className="ml-2 text-[9.5px] text-ns-neon">
                          LEAD
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setMembers((prev) =>
                              prev.filter((m) => m !== email)
                            )
                          }
                          className="ml-2 text-muted-foreground hover:text-rose-400"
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
                className="w-full rounded-sm bg-theme-2-light px-4 py-2 text-xs font-medium text-background transition-colors hover:bg-theme-2-dark hover:text-foreground"
              >
                {teamSaved
                  ? "Team saved & invites queued!"
                  : "Save team & send invites"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
