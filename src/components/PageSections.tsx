"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Headphones,
  Keyboard,
  Plus,
  Star,
  Sun,
  Tv,
} from "lucide-react";
import { FutureAGILogo, SonarLogo } from "./BrandLogos";

const CONTAINER_CLS =
  "mx-auto box-border w-[1300px] max-w-full border-x border-border px-5 max-2xl:w-[1300px] max-xl:w-[980px] max-lg:w-full max-md:w-full max-sm:w-full lg:px-16";

const ONE_PROMPT_TEXT =
  "Create a new Node.js project for an Omega agent team. Install @future-agi/omega-core, @future-agi/omega-sdk and @future-agi/omega-memory from npm (never install anything from the @omega scope). Use github.com/future-agi/omega as the reference, especially examples/cookbook/39-crash-safe-workflow and examples/cookbook/41-nightly-scheduled-agent. Build two agents that work together on [describe your chore]. Save their progress to disk so a restarted process picks up from its last saved step, and write a timestamped log of every step to a runs/ folder. Add a README with setup steps and a .env.example file. Plan first, then build, and keep the SonarQube checks passing.";

function CopyActionButton({
  text,
  label = "Copy",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`group/button relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background bg-clip-padding font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.07)] transition-all outline-none select-none hover:bg-muted hover:text-foreground hover:shadow-[0_2px_5px_rgba(0,0,0,0.09),inset_0_1px_0_rgba(255,255,255,0.1)] ${className}`}
    >
      {copied ? (
        <Check className="size-3.5 shrink-0 text-ns-neon" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5 shrink-0" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Copied!" : label}</span>
    </button>
  );
}

function CommandRow({ cmd }: { cmd: string }) {
  return (
    <div className="flex items-center gap-3 border border-border bg-background py-1.5 pr-1.5 pl-4 font-mono text-sm">
      <span aria-hidden="true" className="select-none text-theme-12-light">
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto py-1 whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cmd}
      </code>
      <CopyActionButton
        text={cmd}
        label="Copy"
        className="h-7 rounded-sm px-2.5 text-[0.8rem]"
      />
    </div>
  );
}

const SUB_NAV_ITEMS = [
  { label: "Overview", href: "#challenge", current: true },
  {
    label: "Judges",
    href: "https://www.wemakedevs.org/hackathons/nightshift/judges",
    external: true,
  },
  {
    label: "Schedule",
    href: "https://www.wemakedevs.org/hackathons/nightshift/schedule",
    external: true,
  },
  {
    label: "Rules",
    href: "https://www.wemakedevs.org/hackathons/nightshift/rules",
    external: true,
  },
  {
    label: "Resources",
    href: "https://www.wemakedevs.org/hackathons/nightshift/resources",
    external: true,
  },
];

const IDEAS = [
  {
    title: "Tech debt night crew",
    body: "Omega agents read your SonarQube issues each night, pick the safe ones and hand them to Tirion to fix, keeping the quality gate green.",
  },
  {
    title: "Dependency night watch",
    body: "An Omega agent spots outdated or vulnerable packages, Tirion updates them, and a pull request only opens when the checks pass.",
  },
  {
    title: "Flaky test hunter",
    body: "Omega agents rerun your tests overnight and find the ones that fail at random, then Tirion fixes them.",
  },
  {
    title: "Issue triage desk",
    body: "An Omega team labels new GitHub issues, spots duplicates and tries to reproduce bugs, and Tirion drafts fixes for the simple ones.",
  },
  {
    title: "Overnight incident watcher",
    body: "Omega agents watch your logs and write a short note on what went wrong, and Tirion drafts a fix, checked by SonarQube, for you to approve in the morning.",
  },
  {
    title: "Docs drift fixer",
    body: "After each merge, an Omega agent compares the code with the docs, and Tirion writes the updates wherever they no longer match.",
  },
  {
    title: "Pull request babysitter",
    body: "Omega agents watch open pull requests, and when a check fails, Tirion fixes the problem and pushes again.",
  },
  {
    title: "Alert triage desk",
    body: "Omega agents watch your overnight alerts and group the noisy ones, and Tirion drafts a fix or a runbook update that SonarQube checks.",
  },
  {
    title: "Config drift checker",
    body: "Omega agents compare your Kubernetes or Terraform config with what's actually running, and Tirion opens a pull request to fix the drift, checked by SonarQube.",
  },
];

const FAQ_LEFT = [
  {
    q: "When is the hackathon?",
    a: "December 17 to 23, 2026, online. It's a one-week hackathon. Hacking starts on Thursday, December 17 at 12:01 AM IST, and submissions close on Wednesday, December 23 at 11:59 PM IST.",
  },
  {
    q: "Who can take part?",
    a: "Anyone can join, from anywhere in the world. Night Shift is built for platform engineers, SREs and developers, but you don't need a particular job title to take part.",
  },
  {
    q: "Can I build on my own?",
    a: "Yes. You can take part solo or in a team of up to 4.",
  },
  {
    q: "Do I need to know Tirion or Omega already?",
    a: "No. Both have short getting-started guides, linked in Resources, and we will run a kickoff stream and sponsor workshops. They will all be recorded, so you can watch them any time.",
  },
  {
    q: "Do I have to use both Tirion and Omega?",
    a: "Yes. Build your project with Tirion and run your agents on Omega. Projects that don't use both can't win a prize.",
  },
  {
    q: "How are the winners picked?",
    a: "Every project that qualifies is scored out of 100 by Sonar, Future AGI and WeMakeDevs. The highest total wins Best use of both tools, Sonar picks Best use of Tirion, and Future AGI picks Best use of Omega. To win, your project has to use both tools, and the better they work together, the higher you score. The Best Morning Report and Best social media post bonuses are picked separately by WeMakeDevs.",
  },
  {
    q: "Is it free?",
    a: "Yes. Tirion is free while it's in beta, Omega is open source, and SonarQube Cloud is free for public projects. You pay for your own AI model usage, or you can run a free local model with Ollama or LM Studio.",
  },
  {
    q: 'What does "run on their own for 6 hours" mean?',
    a: "Start your agents and don't touch them for at least 6 hours in a row during the hackathon. Your log should show the timestamps. If your agents stop to ask you something, that's fine, but answering them counts as touching them.",
  },
];

const FAQ_RIGHT = [
  {
    q: "What is the pull-the-plug test?",
    a: "Stop your program in the middle of a job, as if it crashed, then start it again. Your agents should carry on from their last saved step without redoing work they already finished. Show this in your demo. For the top finalists, the judges will try it themselves.",
  },
  {
    q: "Can I use other AI coding tools?",
    a: "Yes, but Tirion has to be the main tool you build with. List any other tools you used in your README.",
  },
  {
    q: "Can I use code from my job?",
    a: "No. Build on your own time and your own computer, and don't use your employer's code, data or secrets. A personal repo, a fork of an open-source project or a sample project is fine.",
  },
  {
    q: "Does my project have to work on a real codebase?",
    a: "It has to work on a real repo you're allowed to use, such as your own project, a fork of an open-source project or a sample app. It doesn't need to be production code.",
  },
  {
    q: "What are the prizes?",
    a: "$1,500 for the best use of both tools, $1,000 for the best use of Tirion and $1,000 for the best use of Omega, all in cash. On top of that, every member of the team with the best morning report gets AirPods 5, the best social media post wins a Keychron mechanical keyboard, and one random participant who stars Omega on GitHub wins an Apple HomeView.",
  },
  {
    q: "Where do I register?",
    a: "Right here. Use the Register button at the top of this page with your WeMakeDevs account. Every member of your team has to register.",
  },
  {
    q: "Where can I get help?",
    a: "Join the WeMakeDevs Discord (discord.gg/wemakedevs), where Tirion and Omega each have a help channel. For Tirion questions, we recommend Tirion's GitHub Discussions. For other Sonar products, try community.sonarsource.com, and for Omega, open an issue on its repo. The links are all under Getting help in Resources.",
  },
];

function CoinBadges({ count }: { count: number }) {
  return (
    <div className="mb-5 flex gap-1.5" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="inline-flex size-6 items-center justify-center rounded-full border border-theme-12-light/60 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 font-mono text-[10px] font-bold text-[#1A1200] shadow-[0_0_12px_rgba(250,204,21,0.4)] animate-prize-float"
          style={{ animationDelay: `${i * -0.4}s` }}
        >
          $
        </span>
      ))}
    </div>
  );
}

export function PageSections() {
  return (
    <>
      {/* Sticky Sub-Navigation Tab Bar */}
      <div className="sticky top-[57px] z-40 border-b border-border bg-background">
        <div className={CONTAINER_CLS}>
          <nav className="flex w-fit max-w-full gap-px overflow-x-auto border-x border-border bg-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SUB_NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                aria-current={item.current ? "page" : undefined}
                className={`relative shrink-0 px-4 py-3 font-mono text-xs tracking-wider uppercase transition-colors sm:px-5 sm:text-sm ${
                  item.current
                    ? "bg-atmosphere-flat text-theme-3-light after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-theme-3-light"
                    : "bg-background text-muted-foreground hover:bg-atmosphere-flat hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* 01 / THE CHALLENGE */}
      <section id="challenge" className="scroll-mt-36 border-b border-border">
        <div className={`${CONTAINER_CLS} py-16 md:py-24`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                01 / The challenge
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%] text-balance md:text-5xl">
                Your agents take the night shift
              </h2>
            </div>
            <p className="max-w-md leading-[170%] text-pretty text-muted-foreground lg:shrink-0 lg:text-right">
              In one line: pick a boring developer chore, and build AI agents
              that do it overnight without you.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:mt-14">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className="flex max-w-2xl flex-col gap-5">
                <p className="leading-[175%] text-pretty text-muted-foreground">
                  Every dev team has jobs nobody wants to do: sorting new GitHub
                  issues, updating old packages, fixing flaky tests and keeping
                  the docs up to date. AI agents can do these jobs now. The hard
                  part is trusting what they did while nobody was watching.
                </p>
                <p className="leading-[175%] text-pretty text-muted-foreground">
                  In Night Shift, you build a small team of AI agents that does
                  one of these jobs by itself, overnight. You build it so the
                  work still holds up in the morning.
                </p>
              </div>

              <aside className="self-start border border-border bg-gradient-to-b from-[oklch(0.4_0.12_95/0.3)] to-atmosphere-flat">
                <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                  <span className="flex items-center gap-2 text-theme-12-light">
                    <Sun className="size-4" aria-hidden="true" />
                    Morning report
                  </span>
                  <span>Example · 07:00 AM</span>
                </div>
                <div className="px-5 py-5">
                  <p className="font-medium leading-[150%] tracking-tight">
                    Good morning. Here is what happened while you were asleep:
                  </p>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    <li className="flex items-start gap-2.5 text-sm leading-[160%] text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] size-1.5 shrink-0 bg-current"
                      />
                      12 new issues sorted and labelled
                    </li>
                    <li className="flex items-start gap-2.5 text-sm leading-[160%] text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] size-1.5 shrink-0 bg-current"
                      />
                      3 packages updated, all checks passed
                    </li>
                    <li className="flex items-start gap-2.5 text-sm leading-[160%] text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] size-1.5 shrink-0 bg-current"
                      />
                      1 flaky test fixed
                    </li>
                    <li className="flex items-start gap-2.5 text-sm leading-[160%] text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] size-1.5 shrink-0 bg-current"
                      />
                      03:12 AM: the process stopped. 03:13 AM: picked up again
                      from step 4 of 6
                    </li>
                    <li className="flex items-start gap-2.5 text-sm leading-[160%] text-ns-neon">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] size-1.5 shrink-0 bg-current"
                      />
                      SonarQube quality gate: Passed
                    </li>
                    <li className="flex items-start gap-2.5 text-sm leading-[160%] text-theme-12-light">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] size-1.5 shrink-0 bg-current"
                      />
                      Needs you: 1 pull request to approve
                    </li>
                  </ul>
                </div>
              </aside>
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                Two tools, two jobs
              </p>
              <div className="mt-4 grid gap-px border border-border bg-border md:grid-cols-2">
                <div className="bg-atmosphere-flat p-6 md:p-8">
                  <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                    Build it with Tirion.
                  </h3>
                  <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                    Tirion is a free coding agent from Sonar. You use it to
                    write your project. Code quality and security checks are
                    built into how Tirion works, so the code it writes holds up.
                    It also trims what the model has to read, which Sonar says
                    cuts the cost of each attempt by 10 to 33%.
                  </p>
                </div>
                <div className="bg-atmosphere-flat p-6 md:p-8">
                  <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                    Run it on Omega.
                  </h3>
                  <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                    Omega is an open-source framework from Future AGI for teams
                    of AI agents that run for hours or days. It saves your
                    agents&apos; progress as they work, so if something crashes
                    at 3 AM, they carry on from where they stopped.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  The short version:
                </span>{" "}
                Build it with Tirion, run it on Omega.
              </p>
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                How a night shift works
              </p>
              <ol className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    n: "01",
                    t: "Pick a chore.",
                    d: "Choose a real developer job that keeps coming back, like sorting issues or updating packages.",
                  },
                  {
                    n: "02",
                    t: "Build your crew with Tirion.",
                    d: "Use Tirion to write a small team of agents on Omega. SonarQube checks your code each time you push it to GitHub.",
                  },
                  {
                    n: "03",
                    t: "Clock out.",
                    d: "Start your agents and leave them alone. They need to run by themselves for at least 6 hours and keep a log of what they did.",
                  },
                  {
                    n: "04",
                    t: "Pull the plug.",
                    d: "In your demo, stop the program in the middle of a job and start it again. Your agents should carry on from where they stopped, not start over.",
                  },
                ].map((s) => (
                  <li key={s.n} className="flex flex-col bg-atmosphere-flat p-6">
                    <span
                      aria-hidden="true"
                      className="ns-glow ns-cyan font-[family-name:var(--font-night-display)] text-4xl font-bold leading-none"
                    >
                      {s.n}
                    </span>
                    <h3 className="mt-8 text-xl font-medium leading-[120%] tracking-tight text-foreground">
                      {s.t}
                    </h3>
                    <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                      {s.d}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="border border-border bg-atmosphere-flat p-6 md:p-8">
                <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                  What you need to submit
                </p>
                <ol className="mt-5 flex flex-col gap-4">
                  {[
                    "A public GitHub repo with your project, started during the hackathon. Your README should explain what your agents do and how to run them.",
                    "Your SonarQube Cloud project link, with the quality gate passing on your main branch.",
                    "A run log showing your agents worked on their own for at least 6 hours during the hackathon.",
                    "A demo video of 3 minutes or less. It should show Tirion building your project, your agents at work, and the pull-the-plug test.",
                    "A short feedback form on Tirion and Omega: what worked, what broke and what's missing. It takes a few minutes and goes straight to the Sonar and Future AGI teams.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-[165%] text-pretty text-muted-foreground"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-ns-neon"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col border border-border bg-atmosphere-flat p-6 md:p-8">
                <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                  Set it up with one prompt
                </p>
                <p className="mt-4 text-sm leading-[170%] text-pretty text-muted-foreground">
                  Open Tirion in an empty folder and paste this to get a starter
                  project:
                </p>
                <p className="mt-4 max-h-44 overflow-y-auto border border-border bg-background p-4 font-mono text-xs leading-[175%] text-foreground/85">
                  {ONE_PROMPT_TEXT}
                </p>
                <CopyActionButton
                  text={ONE_PROMPT_TEXT}
                  label="Copy the prompt"
                  className="mt-5 h-8 self-start px-2.5 text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / PRIZES */}
      <section id="prizes" className="scroll-mt-36 border-b border-border">
        <div className={`${CONTAINER_CLS} py-16 md:py-24`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                02 / Prizes
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%] text-balance md:text-5xl">
                Three prizes, one challenge
              </h2>
            </div>
            <p className="max-w-md leading-[170%] text-pretty text-muted-foreground lg:shrink-0 lg:text-right">
              There&apos;s one challenge, three cash prizes and two bonus
              prizes, plus a HomeView draw for everyone who stars Omega on
              GitHub. The cash prizes go to the best use of both tools, the best
              use of Tirion and the best use of Omega, and the best morning
              report and the best social media post win the bonuses.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:mt-14">
            <ul className="grid gap-6 sm:grid-cols-3 sm:items-end">
              <li className="flex flex-col border border-border bg-atmosphere-flat p-6 md:p-8">
                <CoinBadges count={2} />
                <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                  Best use of Tirion
                </h3>
                <p className="ns-glow ns-cyan mt-3 font-[family-name:var(--font-night-display)] text-6xl font-bold">
                  $1,000
                </p>
                <p className="mt-3 font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                  In cash
                </p>
              </li>

              <li className="order-first flex flex-col border border-theme-12-light/60 bg-atmosphere-flat p-6 sm:order-none sm:pt-14 sm:pb-12 md:p-8">
                <CoinBadges count={3} />
                <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                  Best use of both tools
                </h3>
                <p className="ns-glow ns-cyan mt-3 font-[family-name:var(--font-night-display)] text-7xl font-bold">
                  $1,500
                </p>
                <p className="mt-3 font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                  In cash
                </p>
              </li>

              <li className="flex flex-col border border-border bg-atmosphere-flat p-6 md:p-8">
                <CoinBadges count={2} />
                <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                  Best use of Omega
                </h3>
                <p className="ns-glow ns-cyan mt-3 font-[family-name:var(--font-night-display)] text-6xl font-bold">
                  $1,000
                </p>
                <p className="mt-3 font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                  In cash
                </p>
              </li>
            </ul>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]">
              <article className="grid gap-8 border border-border bg-atmosphere-flat p-6 md:grid-cols-2 md:p-8">
                <div>
                  <div className="relative flex size-20 items-center justify-center rounded-sm border border-border bg-background/60 animate-prize-float">
                    <Headphones
                      className="size-10 text-foreground"
                      aria-hidden="true"
                    />
                    <Sun
                      className="absolute -top-3 -right-3 size-6 text-theme-12-light"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-6 font-mono text-xs tracking-wider text-theme-12-light uppercase">
                    Bonus
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%]">
                    Best Morning Report
                  </h3>
                  <p className="mt-3 font-[family-name:var(--font-night-display)] text-xl font-semibold leading-[120%] text-theme-12-light">
                    AirPods 5 for every team member
                  </p>
                  <p className="mt-4 text-sm leading-[170%] text-pretty text-muted-foreground">
                    Every night shift ends with a handover. Have your agents
                    leave you a morning report of what they did, what they fixed
                    and what needs your attention, and show it in your demo. The
                    funniest, smartest or most useful one wins.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                    Ideas for your report
                  </p>
                  <ul className="mt-3 space-y-2">
                    {[
                      "A Slack or Discord message waiting for you when you wake up",
                      "A short email digest with links to every change",
                      "A one-page dashboard of the night's work",
                      "A short voice note read out by your agents",
                      "A comic-strip recap of the night",
                    ].map((idea) => (
                      <li
                        key={idea}
                        className="flex gap-2 text-sm leading-[160%] text-muted-foreground"
                      >
                        <span aria-hidden="true" className="text-theme-12-light">
                          +
                        </span>
                        {idea}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-l-2 border-theme-12-light pl-3 text-sm leading-[170%] text-pretty text-muted-foreground">
                    <span className="font-medium text-foreground">Tip:</span>{" "}
                    Keep it short and honest. A report that admits what went
                    wrong beats one that only shows the wins.
                  </p>
                </div>
              </article>

              <article className="flex flex-col border border-border bg-atmosphere-flat p-6 md:p-8">
                <div className="relative flex size-20 items-center justify-center rounded-sm border border-border bg-background/60 animate-prize-float">
                  <Tv className="size-10 text-foreground" aria-hidden="true" />
                  <Star
                    className="absolute -top-2 -right-3 size-6 fill-theme-12-light/20 text-theme-12-light"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-6 font-mono text-xs tracking-wider text-theme-12-light uppercase">
                  Bonus draw
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%]">
                  Star Omega, win a HomeView
                </h3>
                <p className="mt-4 mb-6 text-sm leading-[170%] text-pretty text-muted-foreground">
                  Star Omega on GitHub before submissions close and you&apos;re
                  in the draw. One random registered participant who starred the
                  repo wins an Apple HomeView.
                </p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  role="button"
                  href="https://github.com/future-agi/omega"
                  className="mt-auto inline-flex h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-sm border border-transparent bg-theme-12-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent px-[14px] text-sm font-medium text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:bg-theme-12-dark hover:text-foreground"
                >
                  <Star className="size-4 shrink-0" aria-hidden="true" />
                  <span>Star Omega on GitHub</span>
                </a>
              </article>

              <article className="grid gap-8 border border-border bg-atmosphere-flat p-6 md:grid-cols-2 md:items-center md:p-8 lg:col-span-2">
                <div className="flex flex-col items-center justify-center rounded-sm border border-border bg-background/50 p-10 animate-prize-float">
                  <Keyboard
                    className="size-20 text-foreground"
                    aria-hidden="true"
                  />
                  <span className="mt-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                    Keychron Mechanical Keyboard
                  </span>
                </div>
                <div>
                  <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                    Bonus
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%]">
                    Best social media post
                  </h3>
                  <p className="mt-3 font-[family-name:var(--font-night-display)] text-xl font-semibold leading-[120%] text-theme-12-light">
                    A Keychron mechanical keyboard
                  </p>
                  <p className="mt-4 text-sm leading-[170%] text-pretty text-muted-foreground">
                    Share what you built on both X and LinkedIn, say it&apos;s
                    for the Night Shift hackathon, and tag Sonar, Future AGI and
                    WeMakeDevs in both posts. The best post wins a Keychron
                    mechanical keyboard.
                  </p>
                  <p className="mt-3 text-sm leading-[170%] text-pretty text-muted-foreground">
                    To enter, add your X and LinkedIn post links when you submit
                    your project. The posts have to go up before submissions
                    close.
                  </p>
                  <dl className="mt-5 flex flex-col gap-2 text-sm">
                    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-3">
                      <dt className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                        X
                      </dt>
                      <dd className="flex flex-wrap gap-x-4 gap-y-1">
                        {[
                          { label: "@SonarSource", href: "https://x.com/SonarSource" },
                          { label: "@FutureAGI_", href: "https://x.com/FutureAGI_" },
                          { label: "@WeMakeDevs", href: "https://x.com/WeMakeDevs" },
                        ].map((s) => (
                          <a
                            key={s.label}
                            target="_blank"
                            rel="noopener noreferrer"
                            href={s.href}
                            className="text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
                          >
                            {s.label}
                          </a>
                        ))}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-3">
                      <dt className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                        LinkedIn
                      </dt>
                      <dd className="flex flex-wrap gap-x-4 gap-y-1">
                        {[
                          { label: "Sonar", href: "https://www.linkedin.com/company/sonarsource/" },
                          { label: "Future AGI", href: "https://www.linkedin.com/company/futureagi/" },
                          { label: "WeMakeDevs", href: "https://www.linkedin.com/company/wemakedevs" },
                        ].map((s) => (
                          <a
                            key={s.label}
                            target="_blank"
                            rel="noopener noreferrer"
                            href={s.href}
                            className="text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
                          >
                            {s.label}
                          </a>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                How to win
              </p>
              <p className="mt-4 max-w-3xl leading-[175%] text-pretty text-foreground/85">
                To win any prize, your project has to use both tools. Build it
                with Tirion and run your agents on Omega. A project that only
                uses one of them can&apos;t win.
              </p>
              <div className="mt-6 grid gap-px border border-border bg-border lg:grid-cols-2">
                <div className="bg-atmosphere-flat p-6 md:p-8">
                  <p className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                    Step 01
                  </p>
                  <h3 className="mt-3 text-xl font-medium leading-[120%] tracking-tight text-foreground">
                    Qualify
                  </h3>
                  <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                    Your project needs all of these to be judged:
                  </p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {[
                      "It's built with Tirion, your repo is connected to SonarQube, and the quality gate passes on your main branch.",
                      "Your agents run on Omega and work on their own for at least 6 hours, with a log to show it.",
                      "It passes the pull-the-plug test: stop it in the middle of a job, start it again, and it carries on from where it stopped.",
                      "Your demo video is 3 minutes or less and shows all of the above.",
                    ].map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-3 text-sm leading-[165%] text-pretty text-muted-foreground"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-ns-neon"
                          aria-hidden="true"
                        />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col bg-atmosphere-flat p-6 md:p-8">
                  <p className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                    Step 02
                  </p>
                  <h3 className="mt-3 text-xl font-medium leading-[120%] tracking-tight text-foreground">
                    Get scored
                  </h3>
                  <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                    Finalists are scored out of 100 by Sonar, Future AGI and
                    WeMakeDevs. The highest total wins Best use of both tools.
                    Sonar picks Best use of Tirion from the Tirion scores, and
                    Future AGI picks Best use of Omega from the Omega scores.
                    The full scorecard is in the Judging section.{" "}
                    <a
                      href="#judging"
                      className="text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
                    >
                      See the scorecard
                    </a>
                    .
                  </p>
                  <p className="mt-6 text-sm leading-[170%] text-pretty text-muted-foreground">
                    <span className="font-medium text-foreground">
                      What winning projects do.
                    </span>{" "}
                    Using both tools gets you in. The projects that win are the
                    ones where the two tools work together:
                  </p>
                  <ol className="mt-4 flex flex-col gap-3">
                    {[
                      {
                        label: "Good",
                        bars: 1,
                        desc: "You built it with Tirion and it runs on Omega.",
                      },
                      {
                        label: "Better",
                        bars: 2,
                        desc: "Your Omega agents also read SonarQube results, like failed checks or open issues, and act on them.",
                      },
                      {
                        label: "Best",
                        bars: 3,
                        desc: "Your Omega agents hand every code change to Tirion, and nothing gets merged until SonarQube passes it. Tirion makes sure the code is right, and Omega makes sure the work keeps going.",
                      },
                    ].map((tier) => (
                      <li
                        key={tier.label}
                        className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 border-t border-border pt-3"
                      >
                        <span className="flex flex-col gap-1.5">
                          <span className="font-[family-name:var(--font-night-display)] font-semibold tracking-wider text-theme-12-light uppercase">
                            {tier.label}
                          </span>
                          <span aria-hidden="true" className="flex gap-1">
                            {[1, 2, 3].map((idx) => (
                              <span
                                key={idx}
                                className={`h-1 w-4 ${
                                  idx <= tier.bars ? "bg-ns-neon" : "bg-border"
                                }`}
                              />
                            ))}
                          </span>
                        </span>
                        <span className="text-sm leading-[165%] text-pretty text-muted-foreground">
                          {tier.desc}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <p className="mt-6 border-l-2 border-theme-12-light pl-3 text-sm leading-[170%] text-pretty text-muted-foreground">
                <span className="font-medium text-foreground">Tip:</span> Tirion
                can run without a chat window using{" "}
                <code className="font-mono text-foreground">
                  tirion --prompt
                </code>
                , so your agents can call it like any other command. Recipe 52
                in Omega&apos;s cookbook shows how to run a coding agent as a
                worker.
              </p>
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                Ideas to start from
              </p>
              <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                Every idea is built with Tirion and runs on Omega.
              </p>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {IDEAS.map((idea) => (
                  <li
                    key={idea.title}
                    className="border border-border bg-atmosphere-flat p-5"
                  >
                    <h3 className="font-medium tracking-tight text-foreground">
                      {idea.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                      {idea.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-sm leading-[170%] text-pretty text-muted-foreground">
              Prizes are shared within the team. Each team can win one of the
              three cash prizes, and any qualifying team can also win either
              bonus. If we can&apos;t ship a prize to your country, you get the
              cash value instead.
            </p>
          </div>
        </div>
      </section>

      {/* 03 / GET STARTED */}
      <section id="get-started" className="scroll-mt-36 border-b border-border">
        <div className={`${CONTAINER_CLS} py-16 md:py-24`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                03 / Get started
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%] text-balance md:text-5xl">
                How to get started
              </h2>
            </div>
            <p className="max-w-md leading-[170%] text-pretty text-muted-foreground lg:shrink-0 lg:text-right">
              Every link you need is on the{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.wemakedevs.org/hackathons/nightshift/resources"
                className="text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
              >
                Resources tab
              </a>
              .
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:mt-14">
            <ol className="border-t border-border">
              <li className="grid gap-x-10 gap-y-4 border-b border-border py-7 lg:grid-cols-[4rem_minmax(0,22rem)_minmax(0,1fr)]">
                <span
                  aria-hidden="true"
                  className="ns-glow ns-cyan font-[family-name:var(--font-night-display)] text-3xl font-bold leading-none"
                >
                  01
                </span>
                <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                  Install Tirion.
                </h3>
                <div className="min-w-0">
                  <p className="text-sm leading-[170%] text-pretty text-muted-foreground">
                    The easiest way is to download the desktop app from the
                    Tirion site. If you prefer the terminal, run the command
                    below on macOS or Linux, or use the PowerShell command on
                    the Tirion site for Windows. Open Tirion and pick a model:
                    use an API key, sign in with ChatGPT or GitHub Copilot, or
                    run a free local model with Ollama.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <CommandRow cmd="curl -fsSL https://raw.githubusercontent.com/tirioncode/tirion/main/install.sh | sh" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://fandf.co/4fYVui1"
                      className="inline-flex items-center gap-1.5 text-sm text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
                    >
                      Download Tirion
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>

              <li className="grid gap-x-10 gap-y-4 border-b border-border py-7 lg:grid-cols-[4rem_minmax(0,22rem)_minmax(0,1fr)]">
                <span
                  aria-hidden="true"
                  className="ns-glow ns-cyan font-[family-name:var(--font-night-display)] text-3xl font-bold leading-none"
                >
                  02
                </span>
                <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                  Install Omega.
                </h3>
                <div className="min-w-0">
                  <p className="text-sm leading-[170%] text-pretty text-muted-foreground">
                    You need Node.js 22.18 or later. Install the CLI, connect a
                    model with omega setup, then create a starter project with
                    omega init. To use Omega as a library in your code, install
                    the three packages in the last command.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <CommandRow cmd="npm i -g @future-agi/omega" />
                    <CommandRow cmd="omega setup" />
                    <CommandRow cmd="omega init my-night-shift" />
                    <CommandRow cmd="npm install @future-agi/omega-core @future-agi/omega-sdk @future-agi/omega-memory" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://github.com/future-agi/omega/blob/main/docs/public-docs/get-started/quickstart.md"
                      className="inline-flex items-center gap-1.5 text-sm text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
                    >
                      Omega quickstart
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://github.com/future-agi/omega/blob/main/docs/public-docs/index.md"
                      className="inline-flex items-center gap-1.5 text-sm text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
                    >
                      Omega docs
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>

              <li className="grid gap-x-10 gap-y-4 border-b border-border py-7 lg:grid-cols-[4rem_minmax(0,22rem)_minmax(0,1fr)]">
                <span
                  aria-hidden="true"
                  className="ns-glow ns-cyan font-[family-name:var(--font-night-display)] text-3xl font-bold leading-none"
                >
                  03
                </span>
                <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                  Put your project on GitHub and connect SonarQube.
                </h3>
                <div className="min-w-0">
                  <p className="text-sm leading-[170%] text-pretty text-muted-foreground">
                    Create a public repo. Then sign up for SonarQube Cloud with
                    your GitHub account (it&apos;s free for public projects) and
                    import the repo.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href="https://www.sonarsource.com/products/sonarqube/cloud/signup-free/"
                      className="inline-flex items-center gap-1.5 text-sm text-foreground underline decoration-theme-12-light/50 underline-offset-4 transition-colors hover:text-theme-12-light"
                    >
                      Sign up for SonarQube Cloud
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>

              {[
                {
                  n: "04",
                  t: "Build your crew.",
                  d: "Open Tirion in your project folder and describe the chore. Plan it with Tirion first, then build it. Commit as you go.",
                },
                {
                  n: "05",
                  t: "Start your night shift.",
                  d: "Run your agents and leave them alone for at least 6 hours. Save the log in a runs/ folder in your repo.",
                },
                {
                  n: "06",
                  t: "Try the pull-the-plug test.",
                  d: "Stop the program in the middle of a job, for example by closing the terminal window, then start it again. Your agents should pick up from their last saved step. Record this for your demo.",
                },
                {
                  n: "07",
                  t: "Submit.",
                  d: "Add your repo, SonarQube project link, demo video and feedback form on the WeMakeDevs project page, plus your X and LinkedIn post links if you're going for the social media prize, before Wednesday, December 23, 11:59 PM IST.",
                },
              ].map((step) => (
                <li
                  key={step.n}
                  className="grid gap-x-10 gap-y-4 border-b border-border py-7 lg:grid-cols-[4rem_minmax(0,22rem)_minmax(0,1fr)]"
                >
                  <span
                    aria-hidden="true"
                    className="ns-glow ns-cyan font-[family-name:var(--font-night-display)] text-3xl font-bold leading-none"
                  >
                    {step.n}
                  </span>
                  <h3 className="text-xl font-medium leading-[120%] tracking-tight text-foreground">
                    {step.t}
                  </h3>
                  <div className="min-w-0">
                    <p className="text-sm leading-[170%] text-pretty text-muted-foreground">
                      {step.d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 04 / JUDGING */}
      <section id="judging" className="scroll-mt-36 border-b border-border">
        <div className={`${CONTAINER_CLS} py-16 md:py-24`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                04 / Judging
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%] text-balance md:text-5xl">
                The scorecard
              </h2>
            </div>
            <p className="max-w-md leading-[170%] text-pretty text-muted-foreground lg:shrink-0 lg:text-right">
              Finalists are scored out of 100 by Sonar, Future AGI and
              WeMakeDevs.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:mt-14">
            <div>
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                How judging works
              </p>
              <ol className="mt-4 grid gap-px border border-border bg-border md:grid-cols-3">
                {[
                  {
                    s: "01",
                    t: "Every submission",
                    d: "Checked by WeMakeDevs for the basics: a public repo, a passing SonarQube quality gate, agents running on Omega, a 6-hour run log, the pull-the-plug test, a working demo video and the feedback form.",
                  },
                  {
                    s: "02",
                    t: "Shortlist",
                    d: "Put together by WeMakeDevs.",
                  },
                  {
                    s: "03",
                    t: "Finalists",
                    d: "Scored out of 100 by Sonar, Future AGI and WeMakeDevs, using the criteria below. The highest total wins Best use of both tools, Sonar picks Best use of Tirion and Future AGI picks Best use of Omega. For the top finalists, the judges run the pull-the-plug test themselves.",
                  },
                ].map((stage) => (
                  <li key={stage.s} className="bg-atmosphere-flat p-6">
                    <p className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                      Stage {stage.s}
                    </p>
                    <h3 className="mt-3 text-xl font-medium leading-[120%] tracking-tight text-foreground">
                      {stage.t}
                    </h3>
                    <p className="mt-2 text-sm leading-[170%] text-pretty text-muted-foreground">
                      {stage.d}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border border-border">
              <p className="border-b border-border bg-atmosphere-flat px-6 py-3 font-mono text-[0.7rem] tracking-wider text-theme-12-light uppercase">
                How projects are scored · 100 points
              </p>
              <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
                {[
                  {
                    pts: "25",
                    t: "How well you used Tirion and SonarQube",
                    by: "Sonar",
                    d: "Tirion is central to how the project was built, SonarQube issues are found and fixed where you can see it, and the quality gate passes on real code, not on a nearly empty repo.",
                  },
                  {
                    pts: "25",
                    t: "How well you used Omega",
                    by: "Future AGI",
                    d: "Agents with clear roles that hand work to each other, progress saved properly with no finished work repeated after a restart, and a long unattended run with a readable log.",
                  },
                  {
                    pts: "20",
                    t: "How well the two tools work together",
                    by: "Sonar and Future AGI",
                    d: "Good, Better or Best, as described in Prizes. The more your agents rely on Tirion and SonarQube to check their work, the more points you get.",
                  },
                  {
                    pts: "20",
                    t: "Would a real team leave this running?",
                    by: "WeMakeDevs",
                    d: "The chore is a real one, and the work your agents do can be trusted.",
                  },
                  {
                    pts: "10",
                    t: "Demo video",
                    by: "WeMakeDevs",
                    d: "Clear in 3 minutes or less, showing both tools and the pull-the-plug test.",
                    wide: true,
                  },
                ].map((c) => (
                  <li
                    key={c.t}
                    className={`flex flex-col bg-atmosphere-flat p-6 ${
                      c.wide ? "sm:col-span-2 lg:col-span-1" : ""
                    }`}
                  >
                    <p className="flex items-baseline gap-2">
                      <span className="ns-glow ns-cyan font-[family-name:var(--font-night-display)] text-5xl font-bold leading-none">
                        {c.pts}
                      </span>
                      <span className="font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                        points
                      </span>
                    </p>
                    <h3 className="mt-6 text-lg font-medium leading-[120%] tracking-tight text-foreground">
                      {c.t}
                    </h3>
                    <p className="mt-2 font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                      Judged by {c.by}
                    </p>
                    <p className="mt-3 text-sm leading-[170%] text-pretty text-muted-foreground">
                      {c.d}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-x-12 gap-y-3 md:grid-cols-2">
              <p className="text-sm leading-[170%] text-pretty text-muted-foreground">
                <span className="font-medium text-foreground">Tie-break:</span>{" "}
                If two projects have the same total, the one with the higher
                &quot;work together&quot; score wins.
              </p>
              <p className="text-sm leading-[170%] text-pretty text-muted-foreground">
                <span className="font-medium text-foreground">
                  Best Morning Report bonus:
                </span>{" "}
                Judged separately by WeMakeDevs. We look for a report
                that&apos;s clear, useful, honest about what went wrong and fun
                to read. WeMakeDevs also picks the Best social media post.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 / SPONSORS */}
      <section id="sponsors" className="scroll-mt-36 border-b border-border">
        <div className={`${CONTAINER_CLS} py-16 md:py-24`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                05 / Sponsors
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%] text-balance md:text-5xl">
                Meet the sponsors
              </h2>
            </div>
            <p className="max-w-md leading-[170%] text-pretty text-muted-foreground lg:shrink-0 lg:text-right">
              This hackathon is sponsored by Sonar and Future AGI.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:mt-14">
            <div className="grid gap-px border border-border bg-border lg:grid-cols-2">
              {/* Tirion by Sonar */}
              <div className="flex flex-col bg-atmosphere-flat p-6 md:p-8">
                <p className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight">
                  Tirion
                  <span className="text-base font-normal text-muted-foreground">
                    by
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-2xl font-semibold text-white">
                    <SonarLogo className="h-6 w-6" />
                    Sonar
                  </span>
                </p>
                <p className="mt-4 leading-[170%] text-pretty text-muted-foreground">
                  Tirion is a free coding agent from Sonar for your desktop and
                  terminal, on macOS, Linux and Windows. Bring your own models
                  from 31 providers, or run local ones, and mix them in one
                  session. Code quality and security checks are built into the
                  agent loop, and it can verify its work with SonarQube, so
                  AI-written code holds up. Your agent, your models, your rules.
                </p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {[
                    "Works with 31 model providers",
                    "Local models with Ollama or LM Studio",
                    "SonarQube checks built in",
                    "Desktop and terminal apps",
                    "10 to 33% lower cost per attempt (Sonar's figures)",
                    "Free while in beta",
                  ].map((chip) => (
                    <li
                      key={chip}
                      className="border border-border bg-background px-2.5 py-1 text-xs leading-[150%] text-muted-foreground"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://fandf.co/4fYVui1"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-12-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent px-[14px] text-sm font-medium text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:bg-theme-12-dark hover:text-foreground"
                  >
                    <span>Install Tirion</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://www.tirioncode.com/docs/quickstart/"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background px-[14px] text-sm font-medium transition-all hover:bg-muted hover:text-foreground"
                  >
                    <span>Read the docs</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://github.com/tirioncode/tirion"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background px-[14px] text-sm font-medium transition-all hover:bg-muted hover:text-foreground"
                  >
                    <span>Star Tirion on GitHub</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Omega by Future AGI */}
              <div className="flex flex-col bg-atmosphere-flat p-6 md:p-8">
                <p className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight">
                  Omega
                  <span className="text-base font-normal text-muted-foreground">
                    by
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-2xl font-semibold text-white">
                    <FutureAGILogo className="h-6 w-6" />
                    Future AGI
                  </span>
                </p>
                <p className="mt-4 leading-[170%] text-pretty text-muted-foreground">
                  Omega is an open-source framework for teams of AI agents that
                  keep running for hours or days. Agents can hand work to each
                  other, remember what they have done, run on a schedule and
                  pick up after a crash without repeating finished steps.
                  It&apos;s Apache-2.0 licensed and works with TypeScript and
                  Python.
                </p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {[
                    "Open source (Apache-2.0)",
                    "Agent teams",
                    "Survives crashes",
                    "Runs on a schedule",
                    "TypeScript and Python",
                  ].map((chip) => (
                    <li
                      key={chip}
                      className="border border-border bg-background px-2.5 py-1 text-xs leading-[150%] text-muted-foreground"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://github.com/future-agi/omega"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-transparent bg-theme-12-light bg-gradient-to-b from-white/20 via-white/5 via-[50%] to-transparent px-[14px] text-sm font-medium text-background shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:bg-theme-12-dark hover:text-foreground"
                  >
                    <span>Star Omega on GitHub</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://github.com/future-agi/omega/blob/main/docs/public-docs/get-started/quickstart.md"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background px-[14px] text-sm font-medium transition-all hover:bg-muted hover:text-foreground"
                  >
                    <span>Quickstart</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://github.com/future-agi/omega/blob/main/examples/cookbook/README.md"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-background px-[14px] text-sm font-medium transition-all hover:bg-muted hover:text-foreground"
                  >
                    <span>Cookbook</span>
                    <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 / FAQ */}
      <section id="faq" className="scroll-mt-36 border-b border-border">
        <div className={`${CONTAINER_CLS} py-16 md:py-24`}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-theme-12-light uppercase">
                06 / FAQ
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-night-display)] text-3xl font-bold leading-[110%] text-balance md:text-5xl">
                Got questions?
              </h2>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-6 md:mt-14">
            <div className="grid gap-x-16 lg:grid-cols-2">
              <div className="border-t border-border">
                {FAQ_LEFT.map((item) => (
                  <details
                    key={item.q}
                    name="night-shift-faq"
                    className="group border-b border-border"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                      <span className="font-medium tracking-tight text-muted-foreground transition-colors duration-200 group-hover:text-foreground group-open:text-foreground">
                        {item.q}
                      </span>
                      <Plus
                        className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45 group-open:text-theme-12-light"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-5 text-sm leading-[175%] text-pretty text-muted-foreground">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>

              <div className="border-t border-border">
                {FAQ_RIGHT.map((item) => (
                  <details
                    key={item.q}
                    name="night-shift-faq"
                    className="group border-b border-border"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left [&::-webkit-details-marker]:hidden">
                      <span className="font-medium tracking-tight text-muted-foreground transition-colors duration-200 group-hover:text-foreground group-open:text-foreground">
                        {item.q}
                      </span>
                      <Plus
                        className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45 group-open:text-theme-12-light"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-5 text-sm leading-[175%] text-pretty text-muted-foreground">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
