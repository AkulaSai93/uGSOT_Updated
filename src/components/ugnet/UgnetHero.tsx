"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { heroIntro } from "@/lib/motion";
import { ArrowRight, Phone } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { PHONE } from "@/components/site/contact";
import { PortalShowcase } from "./PortalShowcase";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The uGNET page's hero, set like the test it introduces: beams of red
 * light falling from above onto a centred headline (the site's sans, then
 * its red italic accent), the line under it, the two calls, the exam at a
 * glance (date, time, venue, eligibility), and under them the exam portal
 * itself (PortalShowcase): the real portal's dashboard in a browser window,
 * tilted back as if on a desk and straightening up as the page scrolls, its
 * foot fading into the page.
 *
 * Copy is sot.upgrad.com/uGNET's own (read 16 Nov 2026); the counts are
 * the exam pattern's (90 questions, 160 marks, 120 minutes).
 *
 * Motion (GSAP): the light settles in, the headline rises word by word and
 * the rest out of a soft blur (lib/motion heroIntro), the portal rises in
 * after; on scroll (scrubbed) the portal levels out. The beams sway
 * slowly (CSS). Reduced motion: everything still, the portal level.
 */

/** the exam's day, hours, venue and eligibility (sot.upgrad.com/uGNET) */
const DETAILS = [
  { label: "Exam Date", value: "7th Jan, 2027", note: "Thursday" },
  { label: "Test Time", value: "3:00 – 6:00 PM", note: "A 120-minute test" },
  { label: "Venue", value: "Online", note: "At home" },
  {
    label: "Eligibility",
    value: "Minimum 50% in PCM",
    note: "Below 20 years as of July 2026",
  },
];

/** a soft beam of light, falling from the top edge */
function Beam({ className }: { className: string }) {
  return (
    <span
      className={`absolute top-[-10%] h-[85%] origin-top rounded-full bg-[linear-gradient(180deg,rgba(255,59,67,0.55)_0%,rgba(231,0,11,0.18)_45%,rgba(231,0,11,0)_100%)] blur-[28px] motion-safe:animate-[beam_9s_ease-in-out_infinite_alternate] ${className}`}
    />
  );
}

export function UgnetHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        heroIntro(root.current!);

        // the portal levels out as the page scrolls
        gsap.fromTo(
          "[data-portal-tilt]",
          { rotateX: 14, scale: 0.95 },
          {
            rotateX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-portal]",
              start: "top 95%",
              end: "top 25%",
              scrub: 0.6,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="ugnet-title"
      className="relative isolate overflow-hidden bg-canvas px-5 pb-16 pt-[calc(var(--nav-h)+2rem)] text-left sm:px-8 sm:text-center lg:pb-24 lg:pt-[calc(var(--nav-h)+clamp(1.5rem,6vh,3.5rem))]"
    >
      {/* ------------------------------------------------ the light */}
      <div
        aria-hidden
        data-hero-bg
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* the glow the beams fall from */}
        <div className="absolute left-1/2 top-[-30%] h-[55%] w-[120%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(231,0,11,0.35),rgba(231,0,11,0.08)_55%,rgba(0,0,0,0)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-[min(640px,72svh)] max-w-full overflow-hidden">
          <Beam className="left-[8%] w-[90px] rotate-[24deg] [animation-delay:-2s]" />
          <Beam className="left-[20%] w-[140px] rotate-[17deg] opacity-80 [animation-delay:-5s]" />
          <Beam className="left-[33%] w-[70px] rotate-[10deg] opacity-60" />
          <Beam className="right-[33%] w-[70px] -rotate-[10deg] opacity-60 [animation-delay:-3s]" />
          <Beam className="right-[20%] w-[140px] -rotate-[17deg] opacity-80 [animation-delay:-7s]" />
          <Beam className="right-[8%] w-[90px] -rotate-[24deg] [animation-delay:-1s]" />
        </div>
        {/* a faint answer-sheet grid, lit only under the beams */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_55%_at_50%_0%,#000_0%,transparent_100%)]" />
      </div>

      {/* ------------------------------------------------ the copy */}
      <div className="relative mx-auto flex max-w-[1080px] flex-col items-start sm:items-center">
        <h1
          id="ugnet-title"
          data-hero-line
          className="text-balance font-display text-[clamp(2.4rem,min(4.6vw,7.4vh),4.75rem)] font-medium leading-[1.05] tracking-[-0.035em] text-white"
        >
          One test to your
          <br />
          <span className="font-accent text-accent">AI-First B.Tech</span> in CS
        </h1>
        <p
          data-hero-line
          className="mt-5 max-w-[720px] text-pretty text-[16px] sm:mx-auto sm:text-balance sm:text-[16.5px] leading-[1.6] text-white/60 lg:text-[18px]"
        >
          uGNET evaluates your technical reasoning, problem-solving ability,
          computational thinking and readiness for a rigorous computer science
          engineering curriculum.
        </p>

        <div
          data-hero-line
          className="mt-8 flex w-full flex-row items-stretch justify-center gap-2.5 max-sm:[&>*]:min-w-0 max-sm:[&>*]:flex-1 sm:w-auto sm:items-center sm:gap-3 lg:mt-[clamp(1.25rem,3.6vh,2rem)]"
        >
          <GlowButton
            href="#apply"
            className="[&>span:last-child]:px-5 [&>span:last-child]:py-[10px] [&>span:last-child]:text-[15px] max-sm:w-full max-sm:[&>span:last-child]:w-full max-sm:[&>span:last-child]:justify-center max-sm:[&>span:last-child]:gap-1.5 max-sm:[&>span:last-child]:px-2 max-sm:[&>span:last-child]:py-2.5 max-sm:[&>span:last-child]:text-[clamp(12px,3.5vw,14px)]"
          >
            Apply for uGNET
            <ArrowRight size={17} strokeWidth={2.2} aria-hidden />
          </GlowButton>
          <a
            href={PHONE.href}
            className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-white/10 bg-white/[0.06] px-5 py-[10px] text-[15px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/[0.12] max-sm:w-full max-sm:gap-1.5 max-sm:whitespace-nowrap max-sm:px-2 max-sm:py-2.5 max-sm:text-[clamp(12px,3.5vw,14px)] [&>svg]:shrink-0 max-[359px]:[&>svg]:hidden"
          >
            <Phone size={16} aria-hidden />
            {PHONE.label}
          </a>
        </div>

        {/* the exam at a glance, under the calls */}
        <dl
          data-hero-line
          className="relative mt-8 grid w-full grid-cols-2 rounded-[4px] border border-white/[0.1] bg-[#000000] text-left lg:mt-[clamp(1.5rem,4vh,2.5rem)] lg:grid-cols-4"
        >
          {DETAILS.map((f, i) => (
            <div
              key={f.label}
              className={`px-4 py-3 sm:px-6 sm:py-4 ${i % 2 === 1 ? "border-l border-white/[0.1]" : ""} ${
                i > 1 ? "max-lg:border-t max-lg:border-white/[0.1]" : ""
              } ${i === 2 ? "lg:border-l lg:border-white/[0.1]" : ""}`}
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                {f.label}
              </dt>
              <dd className="mt-1">
                <span className="block font-display text-[clamp(1.05rem,1.8vw,1.5rem)] font-medium leading-tight tracking-[-0.02em] text-white">
                  {f.value}
                </span>
                <span className="mt-0.5 block text-[12.5px] leading-snug text-body">
                  {f.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ------------------------------------------------ the portal */}
      <div
        data-portal
        data-hero-late
        className="relative mx-auto mt-12 max-w-[1080px] [perspective:1600px] lg:mt-[clamp(1.5rem,5vh,3rem)]"
      >
        <div
          data-portal-tilt
          className="relative origin-bottom [transform-style:preserve-3d]"
        >
          <div className="@container [mask-image:linear-gradient(180deg,#000_82%,transparent_100%)] max-sm:w-[720px]">
            <PortalShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
