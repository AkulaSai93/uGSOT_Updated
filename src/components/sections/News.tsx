"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * "Latest News & Insights"
 *
 * Layout after "Polaris in the news." on polariscampus.com, in the site's
 * dark theme: the section heading on the left, previous / next arrows on the
 * right, and under them a row of tall cards that starts at the
 * page margin and runs off the right edge of the screen, drifting right to
 * left in an endless loop (hovering or touching it holds it; it can also be
 * swiped or scrolled sideways, or stepped through with the arrows). Each card has the outlet's
 * name and the date on white at the top with an arrow (square corners, as
 * there), and below that a screenshot
 * of the article page itself; the whole card opens the article in a new tab.
 * Under the row, "As featured in" and the outlets' mastheads drifting past.
 *
 * Copy (headlines, outlets, dates): sot.upgrad.com's six scholarship press
 * cards (May 2026, their pictures carrying the outlet's masthead), plus the
 * press coverage sheet's articles for the MongoDB partnership, the ADYPU
 * B.Tech launch and the SSAHE partnership and inauguration — each headline
 * and date as published on the outlet's page, newest first. Links from the
 * sheet that no longer open (Estrade, UNI India) are left out. The article
 * screenshots are in public/images/news/press (the top of each page at
 * 1280px wide, pop-ups and cookie bars removed).
 *
 * LINKS TO ADD: the six scholarship stories' `href` is still a placeholder
 * ("#"), so those cards don't link anywhere yet. Paste the article URL in
 * when you have it (and, ideally, a screenshot of the page as `img`).
 */
type Story = {
  outlet: string;
  date: string;
  /** as published; the card's accessible name, and the picture's alt */
  headline: string;
  /** file in public/images/news, without .jpg ("press/…" for the article
   *  screenshots) */
  img: string;
  /** full article on the outlet's site; "#" until the link is supplied */
  href: string;
};

const STORIES: Story[] = [
  // MongoDB partnership (29 Oct 2026)
  {
    outlet: "CXO Today",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/cxotoday",
    href: "https://cxotoday.com/media-coverage/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership/",
  },
  {
    outlet: "CXO Digital Pulse",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/cxodigitalpulse",
    href: "https://www.cxodigitalpulse.com/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership/",
  },
  {
    outlet: "YourStory",
    date: "29 Oct 2026",
    headline:
      "Startup news and updates: daily roundup (October 29, 2026)",
    img: "press/yourstory",
    href: "https://yourstory.com/2026/10/startup-news-and-updates-daily-roundup-october-29-2026",
  },
  {
    outlet: "Newspatrolling",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/newspatrolling",
    href: "https://newspatrolling.com/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership/",
  },
  {
    outlet: "PNI News",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/pninews",
    href: "https://www.pninews.com/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership/",
  },
  {
    outlet: "Business Scanner",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/businesscanner",
    href: "https://businesscanner.com/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  {
    outlet: "Business News Matrix",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/businessnewsmatrix",
    href: "https://businessnewsmatrix.com/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  {
    outlet: "Biz Development News",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/bizdevelopmentnews",
    href: "https://bizdevelopmentnews.com/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  {
    outlet: "Enterprise Digital News",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/enterprisedigitalnews",
    href: "https://enterprisedigitalnews.com/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  {
    outlet: "Marketing News Online",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/marketingnewsonline",
    href: "https://marketingnewsonline.com/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  {
    outlet: "Right Column Media",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/rightcolumnmedia",
    href: "https://rightcolumnmedia.com/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  {
    outlet: "The 9th Estate",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/the9thestate",
    href: "https://the9thestate.com/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  {
    outlet: "Couture Fashion",
    date: "29 Oct 2026",
    headline:
      "upGrad School of Technology Expands its Industry Learning Ecosystem with MongoDB Partnership",
    img: "press/couturefashion",
    href: "https://couturefashion.net/technology/upgrad-school-of-technology-expands-its-industry-learning-ecosystem-with-mongodb-partnership",
  },
  // ADYPU B.Tech launch (22 Jun 2026)
  {
    outlet: "Sahyadri Startups",
    date: "22 Jun 2026",
    headline:
      "upGrad School of Technology Partners with ADYPU to Launch AI-Focused B.Tech Program",
    img: "press/sahyadristartups",
    href: "https://sahyadristartups.com/news/upgrad-school-of-technology-partners-with-adypu-to-launch-ai-focused-b-tech-program/",
  },
  {
    outlet: "Bizz Buzz",
    date: "22 Jun 2026",
    headline:
      "upGrad School of Technology & ADYPU launch B.Tech programme",
    img: "press/bizzbuzz",
    href: "https://www.bizzbuzz.news/education/upgrad-school-of-technology-adypu-launch-btech-programme-1395119",
  },
  {
    outlet: "PNI News",
    date: "22 Jun 2026",
    headline:
      "upGrad School of Technology and ADYPU Launch Industry-Integrated B.Tech to Build Job-Ready Engineers",
    img: "press/pninews-adypu",
    href: "https://www.pninews.com/upgrad-school-of-technology-and-adypu-launch-industry-integrated-b-tech-to-build-job-ready-engineers/",
  },
  // scholarships (07 May 2026)
  {
    outlet: "The Hindu",
    date: "07 May 2026",
    headline:
      "upGrad School of Technology Introduces Scholarships for AI-Focused B.Tech Programmes, to Address India's Engineering Skills Gap",
    img: "thehindu",
    href: "#",
  },
  {
    outlet: "News in Pics",
    date: "07 May 2026",
    headline:
      "upGrad School of Technology Introduces Scholarships for AI-Focused B.Tech Programmes, to Address India's Engineering Skills Gap.",
    img: "newsinpics",
    href: "#",
  },
  {
    outlet: "Business News for Profit",
    date: "07 May 2026",
    headline:
      "upGrad School of Technology has announced scholarships of up to 100% for students enrolling in its four-year B.Tech Computer Science programmes.",
    img: "businessnewsforprofit",
    href: "#",
  },
  {
    outlet: "PNI News",
    date: "07 May 2026",
    headline:
      "Scholarships are awarded based on defined merit and eligibility criteria, and among eligible candidates, allocation may be on a first-come-first-served basis until exhaustion.",
    img: "pninews",
    href: "#",
  },
  {
    outlet: "Business News This Week",
    date: "07 May 2026",
    headline:
      "The selection process is governed by the uGNET cycle, which includes a rigorous entrance examination and a personal interview.",
    img: "businessnewsthisweek",
    href: "#",
  },
  {
    outlet: "BW Education",
    date: "07 May 2026",
    headline:
      "New Scholarship Scheme Targets AI & Future-tech Engineering Aspirants.",
    img: "bweducation",
    href: "#",
  },
  // SSAHE inauguration and partnership (Dec 2025)
  {
    outlet: "Entrepreneurs News Room",
    date: "24 Dec 2025",
    headline:
      "upGrad School of Technology Launches with Inaugural Ceremony Graced by Karnataka Home Minister",
    img: "press/entrepreneursnewsroom",
    href: "https://www.entrepreneursnewsroom.com/education/upgrad-school-of-technology-launches-with-inaugural-ceremony-graced-by-karnataka-home-minister",
  },
  {
    outlet: "GoaPlusNews",
    date: "24 Dec 2025",
    headline:
      "upGrad School of Technology partners with K’taka SSAHE to Drive Industry-Linked, On-Campus Innovation",
    img: "press/goaplusnews",
    href: "https://goaplusnews.com/?p=11934",
  },
  {
    outlet: "Newspatrolling",
    date: "22 Dec 2025",
    headline:
      "upGrad School of Technology Concludes Inaugural Ceremony with Karnataka Home Minister & SSAHE Chancellor Dr. G. Parameshwara",
    img: "press/newspatrolling-inauguration",
    href: "https://newspatrolling.com/upgrad-school-of-technology-concludes-inaugural-ceremony-with-karnataka-home-minister-ssahe-chancellor-dr-g-parameshwara/",
  },
  {
    outlet: "SMEStreet",
    date: "22 Dec 2025",
    headline:
      "SSAHE And upGrad Partner For Applied Engineering Education",
    img: "press/smestreet",
    href: "https://smestreet.in/sectors/ssahe-and-upgrad-partner-for-applied-engineering-education-10931221",
  },
  {
    outlet: "Edu News",
    date: "19 Dec 2025",
    headline:
      "Siddhartha Academy Partners with upGrad School of Technology to Boost On-Campus Industry Innovation",
    img: "press/edu-news",
    href: "https://edu-news.net/education/siddhartha-academy-partners-with-upgrad-school-of-technology-to-boost-on-campus-industry-innovation",
  },
  {
    outlet: "The Wire",
    date: "18 Dec 2025",
    headline:
      "Karnataka's Siddhartha Academy of Higher Education Partners with upGrad School of Technology to Drive Industry-Linked, On-Campus Innovation",
    img: "press/thewire",
    href: "https://thewire.in/ptiprnews/karnatakas-siddhartha-academy-of-higher-education-partners-with-upgrad-school-of-technology-to-drive-industry-linked-on-campus-innovation",
  },
  {
    outlet: "Business Wire India",
    date: "18 Dec 2025",
    headline:
      "Karnataka's Siddhartha Academy of Higher Education Partners with upGrad School of Technology to Drive Industry-Linked, On-Campus Innovation",
    img: "press/businesswireindia",
    href: "https://www.businesswireindia.com/karnataka's-siddhartha-academy-of-higher-education-partners-with-upgrad-school-of-technology-to-drive-industry-linked-on-campus-innovation-98124.html",
  },
  {
    outlet: "The Tribune",
    date: "18 Dec 2025",
    headline:
      "Karnataka's Siddhartha Academy of Higher Education Partners with upGrad School of Technology to Drive Industry-Linked, On-Campus Innovation",
    img: "press/tribuneindia",
    href: "https://www.tribuneindia.com/news/business/karnatakas-siddhartha-academy-of-higher-education-partners-with-upgrad-school-of-technology-to-drive-industry-linked-on-campus-innovation/",
  },
  {
    outlet: "Lokmat Times",
    date: "18 Dec 2025",
    headline:
      "Karnataka's Siddhartha Academy of Higher Education Partners with upGrad School of Technology to Drive Industry-Linked, On-Campus Innovation",
    img: "press/lokmattimes",
    href: "https://www.lokmattimes.com/business/karnatakas-siddhartha-academy-of-higher-education-partners-with-upgrad-school-of-technology-to-drive-industry-linked-on-campus-innovation/amp/",
  },
  {
    outlet: "SiliconIndia Education",
    date: "18 Dec 2025",
    headline:
      "SSAHE and upGrad Join Forces to Forge India's Future Tech Leaders",
    img: "press/siliconindia",
    href: "https://education.siliconindia.com/news/ssahe-and-upgrad-join-forces-to-forge-india-s-future-tech-leaders-nwid-52856.html",
  },
  {
    outlet: "Devdiscourse",
    date: "18 Dec 2025",
    headline:
      "SSAHE and upGrad Collaborate to Revolutionize Engineering Education",
    img: "press/devdiscourse",
    href: "https://www.devdiscourse.com/article/education/3734257-ssahe-and-upgrad-collaborate-to-revolutionize-engineering-education",
  },
  {
    outlet: "ad-hoc-news.de",
    date: "18 Dec 2025",
    headline:
      "Karnataka's Siddhartha Academy of Higher Education Partners with upGrad School of Technology to Drive Industry-Linked, On-Campus Innovation",
    img: "press/ad-hoc-news",
    href: "https://www.ad-hoc-news.de/boerse/news/marktberichte/karnataka-s-siddhartha-academy-of-higher-education-partners-with-upgrad/68425085",
  },
  {
    outlet: "The Manufacturing Frontier",
    date: "18 Dec 2025",
    headline:
      "Sri Siddhartha Academy of Higher Education Partners with upGrad School of Technology",
    img: "press/themanufacturingfrontier",
    href: "https://www.themanufacturingfrontier.com/siddhartha-academy-of-higher-education-partners-with-upgrad-school-of-technology/",
  },
  {
    outlet: "Social News XYZ",
    date: "17 Dec 2025",
    headline:
      "Karnataka's Siddhartha Academy of Higher Education Partners with upGrad School of Technology to Drive Industry-Linked, On-Campus Innovation",
    img: "press/socialnews",
    href: "https://www.socialnews.xyz/2025/12/17/karnatakas-siddhartha-academy-of-higher-education-partners-with-upgrad-school-of-technology-to-drive-industry-linked-on-campus-innovation/",
  },
  {
    outlet: "Brunei News",
    date: "18 Dec 2025",
    headline:
      "Karnataka's Siddhartha Academy of Higher Education Partners with upGrad School of Technology to Drive Industry-Linked, On-Campus Innovation",
    img: "press/bruneinews",
    href: "http://www.bruneinews.net/news/278761049/karnataka-siddhartha-academy-of-higher-education-partners-with-upgrad-school-of-technology-to-drive-industry-linked-on-campus-innovation",
  },
];

/** the outlets' mastheads, drawn in white for the "As featured in" strip:
 *  every outlet with a story above. The first six were cut from the story
 *  pictures; the rest are each outlet's own logo from its site, knocked out
 *  to white (where a site's logo is an icon beside its name in text, as for
 *  Right Column Media, The 9th Estate and Entrepreneurs News Room, the
 *  name is set beside the icon the same way).
 *  `h` is each mark's height in px, so wide and tall marks read alike. */
const OUTLET_LOGOS: { name: string; file: string; w: number; h: number; px: number }[] = [
  { name: "CXO Today", file: "cxotoday", w: 253, h: 61, px: 26 },
  { name: "CXO Digital Pulse", file: "cxodigitalpulse", w: 521, h: 121, px: 26 },
  { name: "YourStory", file: "yourstory", w: 1024, h: 200, px: 26 },
  { name: "Newspatrolling", file: "newspatrolling", w: 181, h: 80, px: 38 },
  { name: "Business Scanner", file: "businessscanner", w: 717, h: 200, px: 32 },
  { name: "Business News Matrix", file: "businessnewsmatrix", w: 829, h: 141, px: 26 },
  { name: "Biz Development News", file: "bizdevelopmentnews", w: 835, h: 193, px: 26 },
  { name: "Enterprise Digital News", file: "enterprisedigitalnews", w: 851, h: 114, px: 22 },
  { name: "Marketing News Online", file: "marketingnewsonline", w: 643, h: 182, px: 32 },
  { name: "Right Column Media", file: "rightcolumnmedia", w: 809, h: 200, px: 26 },
  { name: "The 9th Estate", file: "the9thestate", w: 568, h: 200, px: 32 },
  { name: "Couture Fashion", file: "couturefashion", w: 337, h: 200, px: 46 },
  { name: "Sahyadri Startups", file: "sahyadristartups", w: 171, h: 68, px: 32 },
  { name: "Bizz Buzz", file: "bizzbuzz", w: 461, h: 200, px: 38 },
  { name: "Entrepreneurs News Room", file: "entrepreneursnewsroom", w: 782, h: 200, px: 32 },
  { name: "GoaPlusNews", file: "goaplusnews", w: 277, h: 200, px: 44 },
  { name: "SMEStreet", file: "smestreet", w: 405, h: 200, px: 38 },
  { name: "Edu News", file: "edunews", w: 244, h: 200, px: 46 },
  { name: "The Wire", file: "thewire", w: 576, h: 200, px: 32 },
  { name: "Business Wire India", file: "businesswireindia", w: 650, h: 94, px: 22 },
  { name: "The Tribune", file: "tribune", w: 150, h: 24, px: 22 },
  { name: "Lokmat Times", file: "lokmattimes", w: 299, h: 27, px: 22 },
  { name: "SiliconIndia Education", file: "siliconindia", w: 740, h: 200, px: 32 },
  { name: "Devdiscourse", file: "devdiscourse", w: 892, h: 200, px: 26 },
  { name: "ad-hoc-news.de", file: "adhocnews", w: 789, h: 200, px: 32 },
  { name: "The Manufacturing Frontier", file: "manufacturingfrontier", w: 276, h: 114, px: 46 },
  { name: "Social News XYZ", file: "socialnewsxyz", w: 493, h: 65, px: 22 },
  { name: "Brunei News", file: "bruneinews", w: 500, h: 83, px: 22 },
  { name: "The Hindu", file: "thehindu", w: 849, h: 84, px: 20 },
  { name: "BW Education", file: "bweducation", w: 554, h: 137, px: 34 },
  { name: "Press Network of India", file: "pninews", w: 499, h: 196, px: 40 },
  { name: "News In Pics", file: "newsinpics", w: 561, h: 140, px: 34 },
  { name: "Business News for Profit", file: "businessnewsforprofit", w: 663, h: 184, px: 38 },
  { name: "Business News This Week", file: "businessnewsthisweek", w: 487, h: 191, px: 40 },
];


const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** the row's side padding: the page margin (container-page's, its content
 *  edge on wide screens), so the first card lines up with the heading */
const ROW_PAD =
  "px-5 lg:px-10 min-[1280px]:px-[calc((100%-1280px)/2+2.5rem)]";

/** `copy`: the second, looping copy of the list, hidden from screen readers
 *  and the tab order */
function PressCard({ s, copy = false }: { s: Story; copy?: boolean }) {
  const live = s.href !== "#";
  const body = (
    <>
      <span className="flex items-start justify-between gap-3 px-4 pb-3 pt-3.5 sm:px-5 sm:pt-4">
        <span className="min-w-0">
          <span className="block truncate text-[14px] font-extrabold uppercase tracking-[0.02em] text-accent sm:text-[15px]">
            {s.outlet}
          </span>
          <span className="mt-0.5 block text-[12px] font-medium text-[#5f5b53]">
            {s.date}
          </span>
        </span>
        {live && (
          <ArrowRight
            size={17}
            strokeWidth={2}
            aria-hidden
            className={`mt-0.5 shrink-0 text-[#5f5b53] transition-transform duration-500 ${EASE} group-hover:translate-x-1 group-hover:text-[#0b0d12]`}
          />
        )}
      </span>
      {/* the article page, from its top */}
      <span className="relative block flex-1 overflow-hidden border-t border-[#e4e2dd] bg-white">
        <Image
          src={`/images/news/${s.img}.jpg`}
          alt={live ? "" : `${s.outlet}: ${s.headline}`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 280px"
          className={`object-cover object-top transition-transform duration-700 ${EASE} group-hover:scale-[1.03]`}
        />
      </span>
    </>
  );
  const card =
    "group flex h-[350px] w-[280px] flex-col overflow-hidden border border-[#e4e2dd] bg-white transition-colors duration-300 sm:h-[400px] sm:w-[340px] lg:h-[430px] lg:w-[400px]";
  return (
    <li data-card aria-hidden={copy || undefined} className="shrink-0">
      {live ? (
        <a
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={copy ? -1 : undefined}
          aria-label={`${s.outlet}, ${s.date}: ${s.headline} (opens in a new tab)`}
          title={s.headline}
          className={`${card} hover:border-white`}
        >
          {body}
        </a>
      ) : (
        <div className={card}>{body}</div>
      )}
    </li>
  );
}

/** width of one copy of the stories in the row (the list is rendered twice) */
function loopWidth(el: HTMLElement | null) {
  const cards = el?.querySelectorAll<HTMLElement>("[data-card]");
  if (!cards || cards.length <= STORIES.length) return 0;
  return cards[STORIES.length].offsetLeft - cards[0].offsetLeft;
}
/** keep a position inside the first copy, jumping by exactly one copy
 *  (invisible, since the second copy is identical) */
function wrap(el: HTMLElement | null, x: number) {
  const w = loopWidth(el);
  if (!w) return x;
  while (x >= w) x -= w;
  while (x < 0) x += w;
  return x;
}
/** hold the drift for `ms` from now */
function holdFor(until: { current: number }, ms: number) {
  until.current = performance.now() + ms;
}

export function News() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  /** the drift: position (kept as a float, since scrollLeft rounds), and
   *  until when it waits after the visitor has moved the row themselves */
  const pos = useRef(0);
  const holdUntil = useRef(0);
  const hovered = useRef(false);

  /** the row drifts right to left by itself while it is on screen; hovering
   *  it holds it (and it waits 2s after the pointer leaves before moving
   *  again); touching it, scrolling it or pressing an arrow holds it for a
   *  moment too */
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const SPEED = 110; // px a second
    let raf = 0;
    let last = 0;
    let visible = false;
    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 200) / 1000 : 0;
      last = t;
      if (visible && !hovered.current && t > holdUntil.current) {
        pos.current = wrap(el, pos.current + SPEED * dt);
        el.scrollLeft = pos.current;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  /** the visitor scrolled the row (wheel, swipe, an arrow): follow them, and
   *  wrap so it never runs out */
  const onScroll = () => {
    const el = row.current;
    if (!el || Math.abs(el.scrollLeft - pos.current) < 2) return;
    holdFor(holdUntil, 1500);
    const x = wrap(el, el.scrollLeft);
    pos.current = x;
    if (Math.abs(x - el.scrollLeft) > 1) el.scrollLeft = x;
  };

  /** one card (and its gap) at a time */
  const step = (dir: 1 | -1) => {
    const el = row.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    holdFor(holdUntil, 2000);
    // going back from the very start: hop to the same place in the second copy
    if (dir === -1 && el.scrollLeft < card.offsetWidth) {
      el.scrollLeft += loopWidth(el);
      pos.current = el.scrollLeft;
    }
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          row.current,
          { x: 60, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: row.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const arrow = (dir: 1 | -1) => (
    <button
      type="button"
      onClick={() => step(dir)}
      aria-label={dir === 1 ? "Next stories" : "Previous stories"}
      className={`grid size-10 place-items-center rounded-[6px] border transition-colors duration-300 ${
        dir === 1
          ? "border-accent bg-accent text-white hover:bg-accent-hover"
          : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
      }`}
    >
      {dir === 1 ? (
        <ChevronRight size={18} strokeWidth={2} aria-hidden />
      ) : (
        <ChevronLeft size={18} strokeWidth={2} aria-hidden />
      )}
    </button>
  );

  return (
    <section
      ref={root}
      id="news"
      className="relative bg-canvas py-12 lg:py-20"
    >
      {/* the heading on the left, previous / next on the right */}
      <div className="container-page flex items-end justify-between gap-6">
        <SectionHeading
          title="Latest"
          accent="News & Insights"
          intro="Curated reports from our global editorial desk."
          align="left"
        />
        <div className="flex shrink-0 gap-2 max-sm:hidden">
          {arrow(-1)}
          {arrow(1)}
        </div>
      </div>

      {/* the cards: from the page margin to the right edge of the screen,
          drifting right to left in a loop (the list is rendered twice) */}
      <div
        ref={row}
        onScroll={onScroll}
        onPointerEnter={() => (hovered.current = true)}
        onPointerLeave={() => {
          // starts again 2s after the pointer leaves
          hovered.current = false;
          holdFor(holdUntil, 2000);
        }}
        onTouchStart={() => holdFor(holdUntil, 4000)}
        onFocus={() => (hovered.current = true)}
        onBlur={() => {
          hovered.current = false;
          holdFor(holdUntil, 2000);
        }}
        className="mt-10 overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:mt-12 [&::-webkit-scrollbar]:hidden"
      >
        <ul className={`flex w-max gap-5 ${ROW_PAD}`}>
          {[...STORIES, ...STORIES].map((s, i) => (
            <PressCard
              key={`${s.img}-${i}`}
              s={s}
              copy={i >= STORIES.length}
            />
          ))}
        </ul>
      </div>

      {/* "As featured in": the outlets' mastheads in white, drifting past;
          hovering pauses them. Two copies of the list, so the loop is seamless. */}
      <div className="container-page mt-10 lg:mt-14">
        <div className="flex items-center gap-6 border-y border-white/[0.08] py-4 sm:gap-10">
          <p className="shrink-0 text-[11px] font-medium uppercase tracking-[0.22em] text-body">
            As featured in
          </p>
          <div className="marquee-mask min-w-0 flex-1">
            <ul
              className="marquee-track items-center"
              // about 1.1s a logo, so the pace holds however many there are
              style={{ animationDuration: `${OUTLET_LOGOS.length * 1.1}s` }}
            >
              {[0, 1].map((copy) =>
                OUTLET_LOGOS.map((l, i) => (
                  <li
                    key={`${copy}-${i}`}
                    aria-hidden={copy === 1 || undefined}
                    className="flex h-12 shrink-0 items-center pr-10 sm:pr-14"
                  >
                    <Image
                      src={`/images/news/outlets/${l.file}.png`}
                      alt={l.name}
                      width={l.w}
                      height={l.h}
                      sizes="240px"
                      style={{ height: l.px * 0.8 }}
                      className="w-auto opacity-80 brightness-0 invert"
                    />
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
