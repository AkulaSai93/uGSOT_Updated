"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Globe, MonitorPlay, Plane, Route, Users, X } from "lucide-react";
import { lenis } from "@/components/motion/SmoothScroll";
import { LinkedInIcon, companyLogos } from "@/components/sections/Team";

gsap.registerPlugin(useGSAP);

/**
 * The "Read more" popups on the Founder and Study Abroad & Research
 * pathways. Copy is from the two track documents (upStart Labs | The Startup
 * Track; Study Abroad & Research). Parts those documents leave for later
 * (event photos, partner-university logos, student start-ups) are left out.
 *
 * A dark sheet over a blurred backdrop, full screen on phones. Closes on Esc,
 * the close button or a click on the backdrop; Lenis is paused while it is
 * open and the sheet scrolls on its own (data-lenis-prevent).
 */
export type PathwayDetailId = "startup" | "research";

export function PathwayDetails({
  id,
  onClose,
}: {
  id: PathwayDetailId;
  onClose: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    lenis?.stop();
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [onClose]);

  useGSAP(
    () => {
      gsap.fromTo(
        root.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.3, ease: "power2.out" },
      );
      gsap.fromTo(
        "[data-sheet]",
        { y: 40 },
        { y: 0, duration: 0.6, ease: "expo.out" },
      );
    },
    { scope: root },
  );

  const title =
    id === "startup"
      ? "upStart Labs: The Startup Track"
      : "Study Abroad & Research";

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100] grid place-items-center bg-black/75 backdrop-blur-[3px] sm:p-6 lg:p-10"
    >
      <div
        data-sheet
        onClick={(e) => e.stopPropagation()}
        className="relative h-full w-full max-w-[960px] overflow-hidden border-white/10 bg-[#0c0c0e] text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] sm:h-auto sm:max-h-[92svh] sm:rounded-[6px] sm:border"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-[6px] bg-white text-[#0b0d12] transition-colors hover:bg-accent hover:text-white sm:right-4 sm:top-4"
        >
          <X size={18} strokeWidth={2} />
        </button>
        <div
          data-lenis-prevent
          className="h-full overflow-y-auto overscroll-contain px-5 pb-10 pt-16 sm:max-h-[92svh] sm:px-10 sm:pb-12 sm:pt-12"
        >
          {id === "startup" ? <Startup /> : <StudyAbroad />}
        </div>
      </div>
    </div>,
    document.body,
  );
}

/* ------------------------------------------------------------ pieces */

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12 border-t border-white/10 pt-8 sm:mt-14 sm:pt-10">
      <h3 className="text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[1.15] tracking-[-0.025em]">
        {title}
      </h3>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** the eight semesters, two to a year, as a four-year journey: on phones a
 *  row of year cards that scrolls sideways (the next one peeking in), from
 *  sm a grid */
function Journey({ themes, note }: { themes: string[]; note?: string }) {
  return (
    <>
      <ol className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
        {[0, 1, 2, 3].map((y) => (
          <li
            key={y}
            className="w-[82%] shrink-0 snap-start rounded-[4px] border border-white/10 bg-white/[0.02] p-4 sm:w-auto"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              Year {y + 1}
            </p>
            <dl className="mt-3 space-y-3">
              {[0, 1].map((k) => {
                const s = y * 2 + k;
                return (
                  <div key={s}>
                    <dt className="text-[12px] text-white/50">
                      Semester {s + 1}
                    </dt>
                    <dd className="mt-0.5 text-[14px] leading-[1.45] text-white/90">
                      {themes[s]}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </li>
        ))}
      </ol>
      {note && <p className="mt-3 text-[13px] text-white/55">{note}</p>}
    </>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 space-y-4 text-[15px] leading-[1.65] text-white/75 sm:text-[16px]">
      {children}
    </div>
  );
}

/* ------------------------------------------------------------ Founder */

type LogoRef = { src: string; w: number; h: number; alt: string };

const ml = (file: string, w: number, alt: string, h = 120): LogoRef => ({
  src: `/images/pathways/mentors/logos/${file}.webp`,
  w,
  h,
  alt,
});
/** mentor companies that have no logo in Team.tsx */
const ML = {
  mpPharma: ml("mp-pharmaceuticals", 180, "MP Pharmaceuticals"),
  sharkTank: ml("shark-tank-india", 183, "Shark Tank India", 240),
  mosaic: ml("mosaic-wellness", 450, "Mosaic Wellness"),
  mesa: ml("mesa", 353, "Mesa School of Business"),
  ef: ml("entrepreneurs-first", 246, "Entrepreneurs First"),
  ea: ml("ea", 120, "Electronic Arts"),
  olyv: ml("olyv", 252, "Olyv"),
  oto: ml("oto", 311, "OTO"),
  bucketlistt: ml("bucketlistt", 538, "Bucketlistt"),
  argusoft: ml("argusoft", 456, "Argusoft"),
  rai: ml("rai", 135, "Rai"),
  nasscom: ml("nasscom", 851, "nasscom"),
  stripe: ml("stripe", 288, "Stripe"),
};

const MENTORS: {
  name: string;
  url: string;
  photo?: string;
  /** a square headshot (not a cut-out): centred, not top-aligned */
  square?: boolean;
  /** their companies' logos (white, in public/images/pathways/mentors/
   *  logos), from public mentions (Dec 2026); the Industry Bigwigs among
   *  them take theirs from Team.tsx instead */
  logos?: LogoRef[];
}[] = [
  {
    name: "Aditya Nema",
    url: "https://www.linkedin.com/in/aditya-nema17/",
    photo: "/images/pathways/mentors/aditya-nema.webp",
    square: true,
    logos: [ML.mpPharma, ML.sharkTank, ML.mosaic],
  },
  {
    name: "Param Jain",
    url: "https://www.linkedin.com/in/param-jain/",
    photo: "/images/pathways/mentors/param-jain.webp",
    square: true,
    logos: [ML.mesa, ML.ef, ML.ea],
  },
  {
    name: "Anamaya Shah",
    url: "https://www.linkedin.com/in/anamayashah/",
    photo: "/images/pathways/mentors/anamaya-shah.webp",
    square: true,
    logos: [ML.olyv, ML.oto],
  },
  {
    name: "Dhruvil Modi",
    url: "https://www.linkedin.com/in/modi-dhruvil/",
    photo: "/images/pathways/mentors/dhruvil-modi.webp",
    square: true,
    logos: [ML.bucketlistt, ML.argusoft],
  },
  {
    name: "Abhishek Srivastava",
    url: "https://www.linkedin.com/in/abhishek-careertrek/",
    photo: "/images/team/abhishek-srivastava.webp",
  },
  {
    name: "Maaheen Jaiswal",
    url: "https://www.linkedin.com/in/maaheen-jaiswal/",
    photo: "/images/team/maaheen-jaiswal.webp",
  },
  {
    name: "Ashank Bhandari",
    url: "https://www.linkedin.com/in/ashankbhandari/",
    photo: "/images/team/ashank-bhandari.webp",
  },
  {
    name: "Vivek Sridhar",
    url: "https://www.linkedin.com/in/vivsridh/",
    photo: "/images/team/vivek-sridhar.webp",
  },
  {
    name: "Shailendra Nath Jha",
    url: "https://www.linkedin.com/in/shailendra-nath-jha/",
    photo: "/images/team/shailendra-nath-jha.webp",
  },
  {
    name: "Gaurav Mittal",
    url: "https://www.linkedin.com/in/gauravmittal-productstrategy-productledgrowth-productmanagement/",
    photo: "/images/pathways/mentors/gaurav-mittal.webp",
    square: true,
    logos: [ML.rai, ML.nasscom, ML.stripe],
  },
];

function Startup() {
  return (
    <>
      <Image
        src="/images/pathways/logos/upstart-white.webp"
        alt="upStart"
        width={508}
        height={180}
        className="h-12 w-auto sm:h-14"
      />
      <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
        upStart Labs · The Startup Track
      </p>
      <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em]">
        Build. Iterate. Scale.
      </h2>
      <Lead>
        <p>
          upStart Labs is the startup, innovation and entrepreneurship ecosystem
          at uGSOT, where we empower students to transform ideas into products
          and products into businesses.
        </p>
        <p>
          At upStart Labs, we bring together technology, business education and
          industry experience to help students develop an entrepreneurial
          mindset.
        </p>
        <p>
          Unlike conventional entrepreneurship initiatives that operate outside
          the academic environment, entrepreneurship at uGSOT is integrated into
          the B.Tech learning journey.
        </p>
        <p>
          Students learn business concepts as part of their academic experience
          and get opportunities to apply those concepts through hands-on
          workshops, industry interactions and real-world challenges.
        </p>
      </Lead>

      <Block title="What you will learn">
        <Journey
          themes={[
            "Entrepreneurial Mindset and Fundamentals of Business",
            "Consumer Behaviour, Market Research and Financial Literacy",
            "Builders Mindset, Problem Solving and Product Thinking",
            "Customer Discovery and Early Traction, Sales and Storytelling",
            "GTM, Distribution, Legal, Company Formation, Cap Table, IP",
            "Startup Finance, Fundraising and Investor Management",
            "Execution: Build Your Startup with 1:1 Mentorship, Accountability and Goal Setting",
            "VC Networking, Funding, Execution",
          ]}
        />
      </Block>

      <Block title="Mentored by industry practitioners">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {MENTORS.map((m) => (
            <li key={m.name}>
              <a
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col items-center rounded-[4px] border border-white/10 bg-white/[0.02] px-3 pb-4 pt-5 text-center transition-colors hover:border-white/25"
              >
                <span className="relative grid size-20 place-items-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_30%,#3a1012,#141416)]">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt=""
                      fill
                      sizes="80px"
                      className={`object-cover ${m.square ? "object-center" : "object-top"}`}
                    />
                  ) : (
                    <span className="text-[22px] font-semibold tracking-[-0.02em] text-white/80">
                      {m.name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  )}
                </span>
                <span className="mt-3 text-[14px] font-semibold leading-tight">
                  {m.name}
                </span>
                {/* where they have worked: the same white logos as the
                    Industry Bigwigs cards, current company first */}
                {(() => {
                  const logos = companyLogos(m.name).length
                    ? companyLogos(m.name)
                    : (m.logos ?? []);
                  return (
                    logos.length > 0 && (
                      <span className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5">
                        {logos.slice(0, 4).map((c) => (
                          <Image
                            key={c.src}
                            src={c.src}
                            alt={c.alt}
                            width={c.w}
                            height={c.h}
                            className={`${c.w / c.h < 1 ? "h-[28px]" : c.w / c.h < 1.6 ? "h-[18px]" : c.w / c.h < 2.1 ? "h-[17px]" : "h-[13px]"} w-auto max-w-[64px] object-contain opacity-80 brightness-0 invert`}
                          />
                        ))}
                      </span>
                    )
                  );
                })()}
                {/* LinkedIn's own blue: its brand blue on the mark, and the
                    lighter blue it uses for links on dark grounds */}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[12px] font-medium text-[#70b5f9] transition-colors group-hover:text-[#a8d4ff]">
                  <span className="grid size-[16px] place-items-center rounded-[3px] bg-[#0a66c2] text-white [&>svg]:size-[10px]">
                    <LinkedInIcon />
                  </span>
                  LinkedIn
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Events">
        <div className="rounded-[4px] bg-[linear-gradient(135deg,#ff3b2f_0%,#e7000b_45%,#a80008_100%)] p-5 sm:p-7">
          <p className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold uppercase tracking-[-0.01em]">
            The Next Bet
          </p>
          <p className="mt-3 text-[15px] leading-[1.6] text-white/90">
            The Next Bet is an AI-powered startup buildathon where students work
            on real-world challenges, develop solutions using technology and AI,
            and present their ideas to industry experts and startup leaders.
          </p>
        </div>
      </Block>
    </>
  );
}

/* ------------------------------------------------------------ Study Abroad & Research */

const DIFFERENCE: [string, string, string][] = [
  [
    "Degree",
    "4-year B.Tech (2027–31)",
    "The same degree, plus weekend-online modules and a credit-carrying certificate from IIIT Bengaluru",
  ],
  [
    "After the degree",
    "1 year of GRE/GMAT prep in India, then 1 year of university search and legwork",
    "No gap years: direct admission to a partner master's abroad, planned in advance",
  ],
  [
    "Master's abroad",
    "A full 2 years at about ₹1.2 crore, starting about 2033; top choice not assured",
    "Enters Semester 2 right after the degree (2031), with 1 semester waived",
  ],
  [
    "Net result",
    "No semester waiver, no major fee discount",
    "Saves 6 months of stay, tuition and logistics cost",
  ],
];

const PARTNERS: [string, string][] = [
  ["USA", "#1 in Co-op · US News Top 50 in US"],
  ["USA", "#1 in Co-op · US News Top 50 in US"],
  ["UAE", "#5 in Co-op · US News Top 100 in US"],
  ["Germany", "#1 in Germany · Times Higher Education"],
  ["Germany", "Among the largest hospital chains in Germany"],
  ["UK", "Triple Crown University · Top 1% Business School"],
  ["Northern Ireland", "Triple Crown University · Top 1% Business School"],
];

const GUIDED = [
  { Icon: Route, text: "Pathway design and academic integration" },
  { Icon: MonitorPlay, text: "Programme delivery" },
  { Icon: Globe, text: "Global university mapping" },
  { Icon: Users, text: "Mentoring" },
  { Icon: Plane, text: "Visa and transfer support" },
];

function StudyAbroad() {
  return (
    <>
      <Image
        src="/images/legacy/logo-abroad.png"
        alt="upGrad Abroad"
        width={569}
        height={155}
        className="h-12 w-auto sm:h-14"
      />
      <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.16em] text-accent">
        Study Abroad &amp; Research
      </p>
      <h2 className="mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em]">
        Start with IIIT Bengaluru. Take your credits global.
      </h2>
      <Lead>
        <p>
          The Study Abroad &amp; Research track at uGSOT pairs the B.Tech with a
          credit-carrying certificate from IIIT Bengaluru and a planned pathway
          to master&apos;s programmes at partner universities in 12 countries.
        </p>
        <p>
          The track brings together the B.Tech degree, a premier-institute
          credential and a planned route to a master&apos;s abroad. The
          track&apos;s modules are delivered live online on weekends. The
          degree&apos;s curriculum, timetable, faculty, evaluation and credits
          stay as they are, and regular teaching, attendance and exams continue
          for every student.
        </p>
        <p>
          Unlike the conventional route, where graduates spend a year preparing
          for the GRE or GMAT and another searching for universities, students
          on this track plan their master&apos;s during the degree. They are
          admitted directly to a partner university, enter its second semester
          and have one semester waived.
        </p>
      </Lead>

      <Block title="What you will learn">
        <Journey
          themes={[
            "Programming-I · Calculus",
            "Programming-II (NumPy, Pandas, Matplotlib, Seaborn) · Linear Algebra",
            "Database Management Systems · Probability and Statistics · DSA",
            "Machine Learning · Optimization for Computer Science",
            "Deep Learning · Artificial Intelligence · Discrete Mathematics",
            "Ethics in AI · Reinforcement Learning",
            "Advanced Certificate Programme in Data Science by IIIT Bengaluru (22-credit certificate)",
            "Foreign university planning, counselling and application procedures",
          ]}
          note="Online · weekends only · 1 credit per semester in Semesters 1–6"
        />
      </Block>

      <Block title="Same degree. Two very different journeys.">
        {/* desktop: a three-column table; phones: one card per stage */}
        <div className="overflow-hidden rounded-[4px] border border-white/10">
          <div className="hidden grid-cols-[150px_1fr_1fr] bg-white/[0.04] text-[12px] font-bold uppercase tracking-[0.12em] text-white/55 md:grid">
            <span className="px-4 py-3">Stage</span>
            <span className="px-4 py-3">Conventional route</span>
            <span className="px-4 py-3 text-accent">This track</span>
          </div>
          {DIFFERENCE.map(([stage, conv, track]) => (
            <div
              key={stage}
              className="grid border-t border-white/10 first:border-t-0 md:grid-cols-[150px_1fr_1fr] md:first-of-type:border-t"
            >
              <span className="px-4 pt-4 text-[14px] font-semibold md:py-4">
                {stage}
              </span>
              <span className="px-4 pt-2 text-[14px] leading-[1.5] text-white/60 md:py-4">
                <span className="mb-0.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-white/40 md:hidden">
                  Conventional route
                </span>
                {conv}
              </span>
              <span className="px-4 pb-4 pt-3 text-[14px] leading-[1.5] text-white md:py-4">
                <span className="mb-0.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-accent md:hidden">
                  This track
                </span>
                {track}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-[4px] bg-accent px-4 py-3 text-[14.5px] font-medium leading-[1.5] sm:px-5">
          ₹3 lakh over the actual fees, spread across semesters, to save ₹20–25
          lakh through one semester waived.
        </p>
      </Block>

      <Block title="Master's options in 12 countries.">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <span className="rounded-[4px] bg-white px-3 py-2">
            <Image
              src="/images/pathways/logos/iiitb.webp"
              alt="IIIT Bengaluru"
              width={300}
              height={85}
              className="h-9 w-auto"
            />
          </span>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-white/80">
            <li>
              <b className="text-white">12</b> countries
            </li>
            <li>
              <b className="text-white">50+</b> global university options
            </li>
            <li>
              <b className="text-white">Top 100</b> QS-ranked destinations
            </li>
          </ul>
        </div>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {PARTNERS.map(([country, note], i) => (
            <li
              key={i}
              className="rounded-[4px] border border-white/10 bg-white/[0.02] px-4 py-3"
            >
              <p className="text-[14px] font-semibold">{country}</p>
              <p className="mt-0.5 text-[13.5px] leading-[1.45] text-white/60">
                {note}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[14.5px] leading-[1.6] text-white/75">
          Pathway to QS Top 50–100 universities. The credential strengthens the
          application, and master&apos;s preparation starts during the degree.
        </p>
      </Block>

      <Block title="Guided by upGrad">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {GUIDED.map(({ Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 rounded-[4px] bg-[linear-gradient(135deg,#ff3b2f_0%,#e7000b_45%,#a80008_100%)] p-4 lg:flex-col lg:items-start"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-[4px] bg-white/15 text-white">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <span className="text-[14px] leading-[1.4] font-medium text-white">
                {text}
              </span>
            </li>
          ))}
        </ul>
      </Block>
    </>
  );
}
