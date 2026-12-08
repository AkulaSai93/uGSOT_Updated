"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Download } from "lucide-react";
import { MaskWord } from "@/components/motion/MaskWord";
import { Magnetic } from "@/components/motion/Magnetic";
import { CompanyLogos } from "@/components/site/CompanyLogos";
import { GlowButton } from "@/components/site/GlowButton";
import { HeroFacts } from "@/components/site/HeroFacts";
import { LightStreaks } from "@/components/site/LightStreaks";
import { HeroRays } from "@/components/sections/HeroRays";

gsap.registerPlugin(useGSAP);

/**
 * Hero — light rays on a plain black ground and the copy over it, one
 * screen tall. The campus film follows in its own section (CampusFilm).
 *
 * The screen: "The school of tech. / The school of tomorrow.",
 * the description, uGNET and the facts, the two calls and the company logos.
 * Behind it: plain near-black, soft light rays fanning down from the top
 * centre (HeroRays),
 * and light streaks racing out from the upper centre (LightStreaks, as in
 * the LMS section). Desktop layout:
 * the headline and the description bottom-left, uGNET, the facts and the
 * calls bottom-right, the company logos under the description; on
 * phones one centred column with the logos under the copy.
 *
 * Reduced motion: everything shown at once, no intro.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-reveal]"), { autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .fromTo(
            q("[data-reveal='word']"),
            { yPercent: 110, rotate: 4, autoAlpha: 0 },
            {
              yPercent: 0,
              rotate: 0,
              autoAlpha: 1,
              duration: 1.15,
              stagger: 0.075,
            },
            0.1,
          )
          .fromTo(
            q("[data-reveal='fade']"),
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1, stagger: 0.06 },
            0.55,
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="hero"
      aria-label="AI-First B.Tech in Computer Science"
      // transparent, on the page's near-black ground
      className="relative bg-transparent text-white"
    >
      <div className="relative isolate h-[calc(100svh-var(--top-h))] min-h-[640px] overflow-clip">
        {/* the ground, behind everything on the stage: the page's
            plain near-black, light rays fanning down from the top centre,
            and light streaks racing out from it */}
        <div aria-hidden className="hero-bg-wrap absolute inset-0 -z-10">
          <HeroRays />
          <LightStreaks strength={0.5} origin={(w, h) => [w / 2, h * 0.22]} />
        </div>

        {/* a soft dark veil over the light where the copy sits, so the
            light stays full at the top and the words read cleanly: from
            lg, heaviest along the bottom (under the copy); on phones, where
            the copy fills the screen, a light veil overall with more of it
            lower down */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.5)_45%,rgba(0,0,0,0.3)_75%,rgba(0,0,0,0.1)_100%)] lg:bg-[linear-gradient(0deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.55)_28%,rgba(0,0,0,0.22)_52%,rgba(0,0,0,0)_72%)]"
        />

        {/* the foot fades it all out into the page's flat near-black below */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[22%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.85)_70%,#000000_100%)]"
        />

        {/* ---------------------------------------- the copy        {/* ---------------------------------------- the copy
            desktop: the headline, the description and the logos
            bottom-left, the details and the calls bottom-right; phones: one
            centred column */}
        <div className="container-page relative z-10 flex h-full flex-col justify-end pb-[clamp(20px,4svh,36px)] pt-[clamp(64px,10svh,96px)] lg:justify-end lg:pb-[clamp(40px,7vh,72px)] lg:pt-[88px]">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
            <div className="lg:min-w-0">
              {/* the words are the heading's real text, one mask each */}
              <h1 className="font-display text-[min(calc((100vw-24px)/9.95),8.5vh)] font-medium leading-[1] tracking-[-0.05em] max-sm:-mx-2.5 max-lg:text-center sm:tracking-[-0.04em] sm:text-[min(8.3vw,7.9vh)] lg:text-[min(5.2vw,8.4vh)] lg:leading-[0.98]">
                <span className="hero-line-1 block">
                  <MaskWord attr="hero">The</MaskWord>{" "}
                  <MaskWord attr="hero">school</MaskWord>{" "}
                  <MaskWord attr="hero">of</MaskWord>{" "}
                  <MaskWord attr="hero">tech.</MaskWord>
                </span>{" "}
                <span className="hero-line-2 block whitespace-nowrap">
                  <MaskWord attr="hero">The</MaskWord>{" "}
                  <MaskWord attr="hero">school</MaskWord>{" "}
                  <MaskWord attr="hero">of</MaskWord>{" "}
                  <span className="font-accent text-accent">
                    <MaskWord attr="hero">tomorrow.</MaskWord>
                  </span>
                </span>
              </h1>
              <p
                data-reveal="fade"
                className="hero-desc mt-[clamp(1rem,2.4vh,1.5rem)] max-w-[560px] text-[14px] leading-relaxed sm:text-[15.5px] text-white/75 max-lg:mx-auto max-lg:text-center lg:text-[17px]"
              >
                A four-year, AI-first B.Tech in Computer Science, with a
                curriculum updated periodically so it never falls a year behind
                the industry.
              </p>

              {/* desktop: the logos, under the description */}
              <div
                data-reveal="fade"
                className="hero-logos mt-[clamp(1.5rem,4vh,2.5rem)] hidden w-[min(620px,46vw)] lg:block"
              >
                <CompanyLogos
                  tone="dark"
                  compact
                  markHeight={24}
                  trackWidth="w-full"
                  repeat={2}
                  className="[&>p]:text-white/55 [&_.marquee-track]:[animation-play-state:running]!"
                />
              </div>
            </div>

            <div className="hero-bottom mt-[clamp(1.25rem,3vh,1.75rem)] w-full max-w-[640px] max-lg:mx-auto max-lg:text-center lg:mt-0 lg:max-w-[min(400px,31vw)] lg:shrink-0 lg:pb-[0.15em]">
              <p
                data-reveal="fade"
                className="text-[14px] font-medium text-white lg:text-[15px]"
              >
                Admission starts with uGNET
              </p>

              <div data-reveal="fade">
                <HeroFacts
                  tone="dark"
                  className="mt-[clamp(0.75rem,1.8vh,1rem)] max-lg:justify-center"
                />
              </div>

              <div
                data-reveal="fade"
                className="mt-[clamp(1.25rem,2.8vh,1.5rem)] flex flex-col items-stretch gap-3 sm:flex-row sm:items-center max-lg:sm:justify-center"
              >
                <Magnetic>
                  <GlowButton
                    href="/apply"
                    className="[&>span:last-child]:py-[11px] max-sm:w-full max-sm:[&>span:last-child]:w-full max-sm:[&>span:last-child]:justify-center max-sm:[&>span:last-child]:py-3 max-sm:[&>span:last-child]:text-[16px]"
                  >
                    Apply Now
                    <ArrowRight
                      size={16}
                      strokeWidth={2.2}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </GlowButton>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <Link
                    href="#brochure"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[6px] border border-white/25 bg-white/[0.08] px-6 py-[11.5px] text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/[0.14] max-sm:w-full max-sm:py-[12.5px] max-sm:text-[16px]"
                  >
                    <Download size={16} strokeWidth={2} aria-hidden />
                    Download Brochure
                  </Link>
                </Magnetic>
              </div>

              {/* phones: the logos under the copy, one running row only */}
              <div
                data-reveal="fade"
                className="mt-[clamp(1rem,2.6svh,2rem)] lg:hidden"
              >
                <CompanyLogos
                  tone="dark"
                  compact
                  markHeight={30}
                  trackWidth="w-full"
                  repeat={2}
                  className="[&>p]:text-center [&>div]:mx-auto [&>p]:text-white/65 [&>div:nth-of-type(2)]:hidden [&_.marquee-track]:[animation-play-state:running]!"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
