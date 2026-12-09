"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * A word that types itself out, letter by letter, holds, deletes itself and
 * types the next one, round and round, with a blinking cursor after it.
 *
 * It starts on the first word already written (so the page reads right
 * before anything moves) and only begins changing after `startDelay`.
 * Screen readers get the first word only, as plain text; the moving copy is
 * hidden from them. Under reduced motion it simply shows the first word.
 */
export function TypeWord({
  words,
  startDelay = 2800,
  typeMs = 85,
  deleteMs = 45,
  holdMs = 2200,
  cursorClassName = "",
}: {
  words: string[];
  /** ms before the first word starts deleting */
  startDelay?: number;
  /** ms per letter typed */
  typeMs?: number;
  /** ms per letter deleted */
  deleteMs?: number;
  /** ms a finished word holds before it deletes */
  holdMs?: number;
  cursorClassName?: string;
}) {
  const [text, setText] = useState(words[0]);
  const cursor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // the cursor blinks (hard on/off, like a text cursor)
    const blink = gsap.to(cursor.current, {
      opacity: 0,
      duration: 0.5,
      ease: "steps(1)",
      repeat: -1,
      yoyo: true,
    });

    let i = 0; // the word on screen
    let n = words[0].length; // letters of it shown
    let deleting = true;
    let timer = 0;

    const step = () => {
      const word = words[i];
      if (deleting) {
        n -= 1;
        setText(word.slice(0, n));
        if (n <= 0) {
          deleting = false;
          i = (i + 1) % words.length;
          timer = window.setTimeout(step, 260);
        } else timer = window.setTimeout(step, deleteMs);
      } else {
        const next = words[i];
        n += 1;
        setText(next.slice(0, n));
        if (n >= next.length) {
          deleting = true;
          timer = window.setTimeout(step, holdMs);
        } else timer = window.setTimeout(step, typeMs);
      }
    };
    timer = window.setTimeout(step, startDelay);
    return () => {
      window.clearTimeout(timer);
      blink.kill();
    };
  }, [words, startDelay, typeMs, deleteMs, holdMs]);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden>
        {/* a zero-width space keeps the line's height while it is empty */}
        {text || "​"}
        {/* no cursor under reduced motion, where the word never changes */}
        <span
          ref={cursor}
          className={`ml-[0.06em] inline-block w-[0.06em] translate-y-[0.08em] self-baseline bg-current align-baseline motion-reduce:hidden ${cursorClassName}`}
          style={{ height: "0.8em" }}
        />
      </span>
    </>
  );
}
