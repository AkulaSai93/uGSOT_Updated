"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Download } from "lucide-react";
import { MaskWord } from "@/components/motion/MaskWord";
import { TypeWord } from "@/components/motion/TypeWord";
import { Magnetic } from "@/components/motion/Magnetic";
import { CompanyLogos } from "@/components/site/CompanyLogos";
import { GlowButton } from "@/components/site/GlowButton";
import { HeroFacts } from "@/components/site/HeroFacts";
import { LightStreaks } from "@/components/site/LightStreaks";
import { HeroRays } from "@/components/sections/HeroRays";

gsap.registerPlugin(useGSAP);

/** the words "The school of …" cycles through (none wider than the first,
 *  so the line never outgrows the phone layout) */
const HERO_WORDS = ["tomorrow.", "builders.", "AI.", "makers."];

/**
 * Hero — light rays on a plain black ground and the copy over it, one
 * screen tall. The campus film follows in its own section (CampusFilm).
 *
 * The screen: "The school of tech. / The school of tomorrow.",
 * the description, uGNET and the facts, the two calls and the company logos.
 * Behind it: near-black, with soft light rays falling from just above the
 * top-left corner and melting into the dark lower down (HeroRays), and
 * white light streaks racing out from the same point (LightStreaks).
 * Desktop layout:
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
        {/* the ground: the page's pure black, with soft light rays falling from just
            above the top-left corner, drifting and gently pulsing, and
            melting into the dark toward the foot */}
        <div
          aria-hidden
          className="hero-bg-wrap absolute inset-0 -z-10 bg-black"
        >
          <HeroRays />
        </div>

        {/* white light streaks racing out from the same point as the light,
            over the whole stage down to its foot; full strength at the top,
            dimmed where the copy sits so the words stay clear */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,#000_0%,#000_22%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.18)_100%)] lg:[mask-image:linear-gradient(180deg,#000_0%,#000_30%,rgba(0,0,0,0.3)_55%,rgba(0,0,0,0.18)_100%)]"
        >
          <LightStreaks
            strength={0.55}
            weight={1.15}
            origin={(w, h) => [w * 0.01, -h * 0.45]}
            fan={[0.9, 0.68]}
            reach={1.5}
            // desktop a touch quicker; phones keep their pace (0.65 x 1.7)
            speed={0.95}
            phoneBoost={1.16}
          />
        </div>


        {/* ---------------------------------------- the copy
            desktop: the headline, the description and the logos
            bottom-left, the details and the calls bottom-right; phones: one
            centred column */}
        <div className="container-page relative z-10 flex h-full flex-col justify-end pb-[clamp(20px,4svh,36px)] pt-[clamp(64px,10svh,96px)] lg:justify-end lg:pb-[clamp(40px,7vh,72px)] lg:pt-[88px]">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
            <div className="lg:min-w-0">
              {/* the words are the heading's real text, one mask each */}
              <h1 className="font-display text-[min(calc((100vw-40px)/9.98),8.5vh)] font-medium leading-[1] tracking-[-0.05em] sm:tracking-[-0.04em] sm:text-[min(8.3vw,7.9vh)] lg:text-[min(5.2vw,8.4vh)] lg:leading-[0.98]">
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
                  {/* the last word types itself out and changes, round
                      and round */}
                  <span className="font-accent text-accent">
                    <MaskWord attr="hero">
                      <TypeWord words={HERO_WORDS} />
                    </MaskWord>
                  </span>
                </span>
              </h1>
              <p
                data-reveal="fade"
                className="hero-desc mt-[clamp(1rem,2.4vh,1.5rem)] max-w-[560px] text-[14px] leading-relaxed sm:text-[15.5px] text-white/75 lg:text-[17px]"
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

            <div className="hero-bottom mt-[clamp(1.25rem,3vh,1.75rem)] w-full max-w-[640px] lg:mt-0 lg:max-w-[min(400px,31vw)] lg:shrink-0 lg:pb-[0.15em]">
              <p
                data-reveal="fade"
                className="text-[14px] font-medium text-white lg:text-[15px]"
              >
                Admission starts with uGNET
              </p>

              <div data-reveal="fade">
                <HeroFacts
                  tone="dark"
                  className="mt-[clamp(0.75rem,1.8vh,1rem)]"
                />
              </div>

              <div
                data-reveal="fade"
                className="mt-[clamp(1.25rem,2.8vh,1.5rem)] flex flex-row items-stretch gap-2.5 max-sm:[&>span]:min-w-0 max-sm:[&>span]:flex-1 sm:items-center sm:gap-3"
              >
                <Magnetic>
                  <GlowButton
                    href="/apply"
                    className="[&>span:last-child]:py-[11px] max-sm:w-full max-sm:[&>span:last-child]:w-full max-sm:[&>span:last-child]:justify-center max-sm:[&>span:last-child]:gap-1.5 max-sm:[&>span:last-child]:px-2 max-sm:[&>span:last-child]:py-3 max-sm:[&>span:last-child]:text-[clamp(12px,3.5vw,14px)]"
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
                    className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[6px] border border-white/25 bg-white/[0.08] px-6 py-[11.5px] text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/[0.14] max-sm:w-full max-sm:gap-1.5 max-sm:px-2 max-sm:py-[12.5px] max-sm:text-[clamp(12px,3.5vw,14px)] [&>svg]:shrink-0 max-[359px]:[&>svg]:hidden"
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
                  markHeight={20}
                  trackWidth="w-full"
                  repeat={2}
                  // smaller marks, closer together: more of them in view
                  className="[&_.marquee-track>ul]:gap-x-6 [&_.marquee-track>ul]:pr-6 [&>p]:text-white/65 [&>p]:max-w-none [&>p]:whitespace-nowrap [&>p]:text-[clamp(10.5px,3.2vw,13px)] [&>div:nth-of-type(2)]:hidden [&_.marquee-track]:[animation-play-state:running]!"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
