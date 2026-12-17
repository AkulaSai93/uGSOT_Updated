"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  MessagesSquare,
  Phone,
  RotateCcw,
  SendHorizontal,
  X,
} from "lucide-react";
import { PHONE } from "@/components/site/contact";
import { reply, type Reply } from "./answer";
import { WaveHeader } from "./WaveHeader";
import "./chat.css";

/**
 * The site's assistant: a floating orb at the bottom right of every page.
 *
 * Tapping the orb grows it to the left into one pill of icons, as on Masters'
 * Union: the brochure and "Ask AI", which opens the chat panel, built
 * after the Figma welcome card: a frosted light card whose
 * head is a moving watercolour of waves (./WaveHeader) carrying the white
 * logo, a bold welcome line, the card's gradient-bordered avatar row (here,
 * a counsellor to call), a labelled row of popular questions, then a pill
 * composer after Masters' Union's (field, hairline, send). Once the conversation starts the
 * waves draw back into a slim band behind the header. Answers come from
 * ./answer.ts.
 */

type Msg = { id: number; from: "user" | "bot"; reply?: Reply; text: string };

/** the popular questions on the welcome screen */
const TOPICS = [
  { label: "Fees", q: "What is the total program fee?" },
  { label: "Eligibility", q: "What are the eligibility criteria?" },
  { label: "uGNET", q: "What is uGNET?" },
  { label: "Placements", q: "Does upGrad School of Technology provide placement support?" },
  { label: "How do I apply?", q: "How do I apply?" },
  { label: "Scholarships", q: "Are scholarships available?" },
];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** the gradient orb: the assistant's face, from launcher to avatar */
function Orb({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`chat-orb block overflow-hidden rounded-full ${className.includes("absolute") ? "" : "relative"} ${className}`}
    >
      <span className="chat-orb-spin absolute left-1/2 top-1/2 -ml-[140px] -mt-[140px] size-[280px] bg-[conic-gradient(from_0deg,#e7000b,#ff7a3c,#ffb199,#ff4fa3,#7c5cff,#5cc8ff,#e7000b)] blur-[6px]" />
      <span className="absolute inset-y-0 right-0 aspect-square rounded-full bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.7),rgba(255,255,255,0)_45%)]" />
    </span>
  );
}

export function ChatWidget() {
  const [tray, setTray] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [hello, setHello] = useState("Hello");
  const chatting = msgs.length > 0;

  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  // a one-time nudge a few seconds in, once per visit
  useEffect(() => {
    if (sessionStorage.getItem("chat-nudged")) return;
    const t = window.setTimeout(() => {
      setNudge(true);
      sessionStorage.setItem("chat-nudged", "1");
    }, 6000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const openChat = useCallback(() => {
    setHello(greeting());
    setMounted(true);
    setOpen(true);
    setTray(false);
    setNudge(false);
  }, []);

  const closeChat = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  // focus the composer when the panel opens (not on touch, where it would
  // throw up the keyboard over the welcome screen)
  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(pointer: fine)").matches) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 250);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open && !tray) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) closeChat();
      else setTray(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, tray, closeChat]);

  // keep the newest message in view
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [msgs, typing]);

  const send = useCallback(
    (raw: string) => {
      const q = raw.trim();
      if (!q || typing) return;
      setDraft("");
      const answer = reply(q);
      const botId = nextId.current + 1;
      nextId.current += 2;
      setMsgs((m) => [...m, { id: botId - 1, from: "user", text: q }]);
      setTyping(true);

      const think = window.setTimeout(() => {
        setTyping(false);
        const full = answer.text;
        if (reducedMotion()) {
          setMsgs((m) => [...m, { id: botId, from: "bot", text: full, reply: answer }]);
          return;
        }
        // the answer writes itself in, a few words at a time
        const parts = full.split(/(\s+)/);
        let shown = 0;
        setMsgs((m) => [...m, { id: botId, from: "bot", text: "" }]);
        const step = () => {
          shown = Math.min(parts.length, shown + 4);
          const done = shown >= parts.length;
          setMsgs((m) =>
            m.map((x) =>
              x.id === botId ? { ...x, text: parts.slice(0, shown).join(""), reply: done ? answer : undefined } : x,
            ),
          );
          if (!done) timers.current.push(window.setTimeout(step, 28));
        };
        step();
      }, 550 + Math.min(700, q.length * 12));
      timers.current.push(think);
    },
    [typing],
  );

  const restart = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setTyping(false);
    setMsgs([]);
    inputRef.current?.focus();
  };

  return (
    <>
      {/* ---------------------------------------------------------- the dock */}
      <div className="chat-dock fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-4 z-[55] flex items-center justify-end sm:bottom-6 sm:right-6">
        {nudge && !open && !tray && (
          <div className="chat-pop absolute bottom-[calc(100%+12px)] right-0 w-[230px] rounded-2xl rounded-br-md border border-white/15 bg-white px-4 py-3 text-[13px] leading-snug text-[#0b0d12] shadow-[0_18px_48px_-16px_rgba(0,0,0,0.6)]">
            <button
              type="button"
              onClick={() => setNudge(false)}
              aria-label="Dismiss"
              className="absolute right-2 top-2 rounded-full p-1 text-[#6b7280] hover:bg-black/5"
            >
              <X className="size-3.5" />
            </button>
            <p className="pr-4 font-semibold">Questions about admissions?</p>
            <button type="button" onClick={openChat} className="mt-1 text-[12.5px] font-medium text-accent hover:underline">
              Ask our AI assistant →
            </button>
          </div>
        )}

        {/* one gradient pill, as on Masters' Union: closed it is the round
            launcher with the logo's mark; tapped, it grows to the left into
            a row of icons (brochure, Ask AI) with the close X at its end */}
        <div
          className={`relative h-[52px] overflow-hidden rounded-full sm:h-16 shadow-[0_12px_32px_-8px_rgba(231,0,11,0.6)] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            tray ? "w-[152px] sm:w-[184px]" : "w-[52px] sm:w-16"
          }`}
        >
          <Orb className="absolute inset-0" />
          <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/40" />
          {/* deepens the colour so the white icons read: a soft glow under
              the mark when closed, an even wash when open */}
          <span
            className={`pointer-events-none absolute inset-0 rounded-full transition-colors duration-500 ${
              tray
                ? "bg-[#4a0014]/30"
                : "bg-[radial-gradient(circle,rgba(110,0,12,0.55)_0%,rgba(110,0,12,0.2)_45%,transparent_72%)]"
            }`}
          />

          <div className="absolute inset-y-0 right-0 flex items-center text-white">
            <div
              className={`flex items-center pl-2 transition-opacity duration-300 ${
                tray ? "opacity-100 delay-150" : "opacity-0"
              }`}
              aria-hidden={!tray}
              inert={!tray}
            >
              <TrayLink href="/brochure/uGSOT-Brochure.pdf" label="Download brochure" external>
                <Download className="size-5 sm:size-[22px]" />
              </TrayLink>
              <button
                type="button"
                onClick={openChat}
                aria-label="Ask AI"
                title="Ask AI"
                className="grid size-[46px] place-items-center rounded-full transition-colors hover:bg-white/15 sm:size-14"
              >
                <MessagesSquare className="size-5 sm:size-[22px]" />
              </button>
            </div>

            <button
              ref={launcherRef}
              type="button"
              onClick={() => (open ? closeChat() : setTray((t) => !t))}
              aria-label={open || tray ? "Close" : "Open help menu"}
              aria-expanded={tray || open}
              className="grid size-[52px] shrink-0 place-items-center rounded-full drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)] transition-transform duration-300 active:scale-95 sm:size-16"
            >
              {open || tray ? (
                <X className="size-5 sm:size-6" />
              ) : (
                <Image
                  src="/images/logo-mark-white.png"
                  alt=""
                  width={61}
                  height={82}
                  className="h-[26px] w-auto sm:h-[32px]"
                />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------- the panel */}
      {mounted && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="uGSOT assistant"
          inert={!open}
          className={`chat-panel fixed inset-x-2 bottom-2 top-[calc(8px+env(safe-area-inset-top))] z-[70] flex origin-bottom-right flex-col overflow-hidden rounded-[16px] border border-white/70 bg-[linear-gradient(180deg,#f8f7fc_0%,#f2f2f8_55%,#eceef6_100%)] text-[#0b0d12] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)] transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:h-[min(700px,calc(100dvh-48px))] sm:w-[400px] ${
            open ? "scale-100 opacity-100 blur-0" : "pointer-events-none translate-y-4 scale-[0.92] opacity-0 blur-[2px]"
          }`}
        >
          {/* the moving watercolour: tall on the welcome screen, a slim band
              behind the header once the conversation starts */}
          <WaveHeader
            playing={open}
            className={`absolute inset-x-0 top-0 z-0 transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              chatting ? "h-[112px]" : "h-[270px]"
            }`}
          />

          {/* head */}
          <header className="relative z-10 flex h-[68px] shrink-0 items-center gap-3 px-4">
            <div
              className={`flex min-w-0 flex-1 items-center gap-2.5 text-white transition-opacity duration-500 ${
                chatting ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <BotMark className="size-9 ring-2 ring-white/40" />
              <div className="min-w-0 drop-shadow-[0_1px_4px_rgba(10,20,80,0.45)]">
                <p className="text-[14.5px] font-semibold leading-tight">uGSOT Assistant</p>
                <p className="flex items-center gap-1.5 text-[12px] text-white/85">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Replies instantly
                </p>
              </div>
            </div>
            {chatting && (
              <IconButton label="Start over" onClick={restart}>
                <RotateCcw className="size-4" />
              </IconButton>
            )}
            <IconButton label="Close chat" onClick={closeChat}>
              <X className="size-[18px]" />
            </IconButton>
          </header>

          {/* body */}
          <div
            ref={listRef}
            data-lenis-prevent
            className="relative z-[1] flex-1 overflow-y-auto overscroll-contain"
          >
            {!chatting ? (
              <Welcome hello={hello} onAsk={send} />
            ) : (
              <ol className="flex flex-col gap-4 px-5 pb-4 pt-8" aria-live="polite">
                {msgs.map((m) =>
                  m.from === "user" ? (
                    <li key={m.id} className="chat-pop max-w-[85%] self-end rounded-[20px] rounded-br-md bg-[#111114] px-4 py-2.5 text-[14px] leading-relaxed text-white">
                      {m.text}
                    </li>
                  ) : (
                    <li key={m.id} className="flex max-w-[92%] gap-2.5 self-start">
                      <BotMark className="mt-1 size-7 shrink-0" />
                      <div className="min-w-0">
                        <div className="rounded-[20px] rounded-tl-md border border-black/[0.05] bg-white px-4 py-3 text-[14px] leading-relaxed text-[#2a2f3a] shadow-[0_6px_20px_-12px_rgba(20,20,60,0.25)]">
                          {m.text}
                          {m.reply?.links && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {m.reply.links.map((l) => (
                                <ReplyLink key={l.href + l.label} {...l} onNavigate={closeChat} />
                              ))}
                            </div>
                          )}
                        </div>
                        {m.reply?.next && m.id === msgs[msgs.length - 1]?.id && (
                          <div className="chat-pop mt-2.5 flex flex-wrap gap-2">
                            {m.reply.next.map((q) => (
                              <Chip key={q} onClick={() => send(q)}>
                                {q}
                              </Chip>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  ),
                )}
                {typing && (
                  <li className="flex items-center gap-2.5 self-start" aria-label="Assistant is typing">
                    <BotMark className="size-7 shrink-0" />
                    <span className="flex gap-1 rounded-full border border-black/[0.05] bg-white px-4 py-3">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="chat-dot size-1.5 rounded-full bg-[#9aa0ab]" style={{ animationDelay: `${i * 150}ms` }} />
                      ))}
                    </span>
                  </li>
                )}
              </ol>
            )}
          </div>

          {/* composer, after Masters' Union's: one pill field, a hairline,
              then send */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
            className="relative z-[1] shrink-0 px-4 pb-[calc(14px+env(safe-area-inset-bottom))] pt-2 sm:pb-4"
          >
            <div className="flex min-h-14 items-center gap-2 rounded-[12px] border border-black/[0.06] bg-white py-2 pl-5 pr-2 shadow-[0_8px_24px_-14px_rgba(20,20,60,0.3)] transition-shadow focus-within:border-black/10 focus-within:shadow-[0_8px_28px_-10px_rgba(231,0,11,0.22)]">
              <label htmlFor="chat-input" className="sr-only">
                Compose your message
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={1}
                value={draft}
                maxLength={400}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send(draft);
                  }
                }}
                placeholder="Compose your message…"
                className="field-sizing-content block max-h-28 min-h-6 flex-1 resize-none bg-transparent text-[14.5px] leading-6 text-[#0b0d12] outline-none placeholder:text-[#9aa0ab]"
              />
              <span aria-hidden className="h-7 w-px shrink-0 bg-black/10" />
              <button
                type="submit"
                disabled={!draft.trim() || typing}
                aria-label="Send"
                className="grid size-10 shrink-0 place-items-center rounded-full text-[#0b0d12] transition-[background-color,color,transform] hover:bg-black/[0.05] active:scale-90 disabled:text-[#c4c7cf] disabled:hover:bg-transparent"
              >
                <SendHorizontal className="size-[22px]" strokeWidth={2.1} />
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- pieces */

/** the assistant's face in the chat: the logo's mark, white on brand red */
function BotMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative block shrink-0 rounded-full bg-[linear-gradient(140deg,#ff4a3d_0%,#e7000b_55%,#a3000a_100%)] shadow-[0_2px_6px_-2px_rgba(163,0,10,0.45)] ${className}`}
    >
      {/* centred absolutely, so its percentage height resolves against the
          circle (as a grid item it fell back to its own size and sat low) */}
      <Image
        src="/images/logo-mark-white.png"
        alt=""
        width={61}
        height={82}
        className="absolute left-1/2 top-1/2 h-[54%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}

function Welcome({ hello, onAsk }: { hello: string; onAsk: (q: string) => void }) {
  return (
    <div className="flex min-h-full flex-col px-5 pb-2">
      {/* the white logo, riding on the waves */}
      <div className="grid h-[132px] place-items-start justify-center pt-1">
        <Image
          src="/images/logo-sot-mono-white.png"
          alt="upGrad School of Technology"
          width={467}
          height={144}
          priority
          className="chat-bob h-auto w-[188px] drop-shadow-[0_2px_10px_rgba(10,20,80,0.55)]"
        />
      </div>

      <div className="chat-pop mt-2 text-center">
        <h2 className="text-[23px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0b0d12]">
          {hello}! Your uGSOT
          <br />
          journey starts here
        </h2>
        <p className="mx-auto mt-2 max-w-[300px] text-[13.5px] leading-snug text-[#6b7280]">
          Ask about the AI-first B.Tech, admissions, uGNET, fees or placements.
        </p>
      </div>

      {/* the Figma card's avatar row: a counsellor, one call away */}
      <div
        className="chat-pop mt-5 flex items-center gap-3 rounded-[12px] border border-[#e2d3f6] bg-[linear-gradient(100deg,#fcf4ff_0%,#f4f1ff_50%,#eef3ff_100%)] p-3 shadow-[0_0_0_4px_rgba(220,204,250,0.22)]"
        style={{ animationDelay: "80ms" }}
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white shadow-[0_2px_8px_-3px_rgba(20,20,60,0.18)] ring-1 ring-black/[0.04]">
          <BotMark className="size-10" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold leading-tight">Talk to a counsellor</p>
          <p className="mt-0.5 text-[12px] leading-snug text-[#7b8090]">
            Toll free · {PHONE.label}
          </p>
        </div>
        <a
          href={PHONE.href}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] bg-[#141416] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-black"
        >
          <Phone className="size-3.5" />
          Call
        </a>
      </div>

      <div className="chat-pop mt-5" style={{ animationDelay: "140ms" }}>
        <p className="text-[13.5px] font-semibold text-[#0b0d12]">Popular questions</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <Chip key={t.label} onClick={() => onAsk(t.q)}>
              {t.label}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}

function Chip({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-black/[0.08] bg-white px-3 py-1.5 text-left text-[12.5px] text-[#3d4452] transition-colors hover:border-accent/40 hover:text-[#0b0d12]"
    >
      {children}
    </button>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-9 shrink-0 place-items-center rounded-full bg-white/20 text-white ring-1 ring-inset ring-white/35 backdrop-blur-md transition-colors hover:bg-white/35"
    >
      {children}
    </button>
  );
}

function TrayLink({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="grid size-[46px] shrink-0 place-items-center rounded-full transition-colors hover:bg-white/15 sm:size-14"
    >
      {children}
    </a>
  );
}

function ReplyLink({
  label,
  href,
  external,
  onNavigate,
}: {
  label: string;
  href: string;
  external?: boolean;
  onNavigate: () => void;
}) {
  const cls =
    "inline-flex items-center gap-1 rounded-full bg-accent-soft px-3 py-1.5 text-[12.5px] font-semibold text-accent transition-colors hover:bg-accent hover:text-white";
  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} onClick={onNavigate} className={cls}>
        {label}
        <ArrowUpRight className="size-3.5" />
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {label}
      <ArrowUpRight className="size-3.5" />
    </a>
  );
}
