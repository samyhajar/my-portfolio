"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface GooeyTextProps {
  texts: string[];
  morphTime?: number;
  cooldownTime?: number;
  className?: string;
  textClassName?: string;
}

// Keep a stable, readable word during cooldown; animate only the transition.
export function GooeyText({ texts, morphTime = 1, cooldownTime = 0.25, className, textClassName }: GooeyTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const wordsKey = JSON.stringify(texts);

  useEffect(() => {
    const words: string[] = JSON.parse(wordsKey);
    const element = textRef.current;
    if (!element || words.length < 2) return;
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;
    let animation: Animation | undefined;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const stop = () => {
      clearTimeout(timer);
      animation?.cancel();
      element.textContent = words[0];
      index = 0;
    };
    const cycle = () => {
      timer = setTimeout(() => {
        animation = element.animate([{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(6px)" }], { duration: morphTime * 500, fill: "forwards" });
        animation.onfinish = () => {
          index = (index + 1) % words.length;
          element.textContent = words[index];
          animation = element.animate([{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)" }], { duration: morphTime * 500, fill: "forwards" });
          animation.onfinish = cycle;
        };
      }, cooldownTime * 1000);
    };
    const syncPreference = () => {
      stop();
      if (!preference.matches) cycle();
    };
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => { stop(); preference.removeEventListener("change", syncPreference); };
  }, [wordsKey, morphTime, cooldownTime]);

  return (
    <div className={cn("relative flex h-full w-full items-center justify-start", className)}>
      <span className="sr-only">{texts.join(", ")}</span>
      <span ref={textRef} aria-hidden="true" className={cn("inline-block whitespace-nowrap font-bold", textClassName)}>{texts[0] ?? ""}</span>
    </div>
  );
}
