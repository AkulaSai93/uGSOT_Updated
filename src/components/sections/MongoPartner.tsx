import Image from "next/image";
import { X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * The MongoDB collaboration, after "Supported by upGrad's robust alumni
 * network": two columns on the page's near-black.
 *
 * Left: the heading ("Academic Collaboration with MongoDB", "with MongoDB"
 * in the site's red serif), a short line, and the two partners' logos with
 * a × between.
 *
 * Right: the signing photo (SOT Website Figma file, node 670:4, cropped as
 * there; public/images/partners/mongodb-signing.webp) set as a printed photo
 * in a frame: an off-white mount with a deeper foot carrying a short
 * caption, square corners, tilted a little, a red tag pinned to the top edge (as on
 * the Student Achievements cards), and a soft red
 * glow behind it. It straightens on hover. On phones and tablets the photo
 * sits straight, under the text, and the logos scale with the screen.
 *
 * The line under the heading is the school's own wording (Dec 2026). The MongoDB logo is the official one (Wikimedia Commons,
 * MongoDB_Logo.svg), with its lettering white as on a dark ground.
 */
export function MongoPartner() {
  return (
    <section
      id="mongodb"
      aria-labelledby="mongodb-title"
      className="relative isolate overflow-hidden bg-[#000000] py-16 lg:py-24"
    >
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="flex flex-col items-start text-left max-lg:items-center max-lg:text-center">
          <h2
            id="mongodb-title"
            data-reveal-item
            className="max-w-[560px] text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white"
          >
            Academic Collaboration{" "}
            <span className="font-accent text-accent">with MongoDB</span>
          </h2>
          <p
            data-intro
            data-reveal-item
            className="mt-4 max-w-[30rem] text-[15px] leading-relaxed text-white/65 lg:text-[16px]"
          >
            This collaboration brings real-world database tech into your
            learning journey, plus a sponsored MongoDB certification to help
            you stand out in the industry.
          </p>

          {/* the two partners, a cross between */}
          <div
            data-reveal-item
            className="mt-9 flex max-w-full items-center gap-3 sm:gap-7 lg:mt-10"
          >
            <Image
              src="/images/logo-sot-white.png"
              alt="upGrad School of Technology"
              width={467}
              height={144}
              className="h-[clamp(32px,11vw,48px)] w-auto shrink-0 sm:h-[64px]"
            />
            <X
              aria-hidden
              size={28}
              strokeWidth={2.5}
              className="size-5 shrink-0 text-white/80 sm:size-7"
            />
            <Image
              src="/images/partners/mongodb-on-dark.svg"
              alt="MongoDB"
              width={1113}
              height={300}
              // an SVG: served as is (the image optimiser skips SVGs)
              unoptimized
              className="h-[clamp(27px,9.2vw,40px)] w-auto shrink-0 sm:h-[54px]"
            />
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[520px] lg:mr-0">
          {/* a soft red glow behind the print */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[8%] -z-10 rounded-full bg-[#e7000b]/35 blur-[80px]"
          />
          <figure className="group relative bg-[#f4f1ea] lg:rotate-[2.5deg] p-[clamp(10px,1.6vw,16px)] pb-0 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95),0_12px_30px_-12px_rgba(231,0,11,0.35)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:rotate-0">
            {/* a red tag pushed onto the top edge with a pushpin, hung a
                little crooked, as on the Student Achievements cards */}
            <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rotate-[-3deg]">
              <span className="block whitespace-nowrap bg-accent px-3.5 pb-1.5 pt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_14px_-6px_rgba(0,0,0,0.55)]">
                Academic Collaboration
              </span>
              {/* the pin: a glossy head with a soft shadow cast down-right */}
              <span
                aria-hidden
                className="absolute left-1/2 top-0 size-3.5 -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#e4e4e4_35%,#8d8d8d_100%)] shadow-[2px_3px_4px_rgba(0,0,0,0.45)]"
              />
            </span>
            <div className="relative aspect-[3079/2731] overflow-hidden shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]">
              <Image
                src="/images/partners/mongodb-signing.webp"
                alt="upGrad School of Technology and MongoDB leaders shaking hands at the signing of their academic collaboration"
                fill
                sizes="(min-width: 1024px) 520px, 92vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-1 py-[clamp(10px,1.4vw,16px)] text-[#2a2522]">
              <span className="whitespace-nowrap font-display text-[clamp(14px,1.5vw,1.25rem)] font-bold leading-none tracking-[-0.02em]">
                upGrad SOT <span className="text-accent">×</span> MongoDB
              </span>
              <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-[#2a2522]/55">
                The signing
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
