"use client";

import { useState } from "react";
import { Button } from "@/components/Button/Button";

export type MarqueeProps = {
  /** Пункти рядка: короткі назви напрямів («UX Research», «Prototyping»). Між ними ставиться крапка `·`. */
  items: string[];
  /** Назва списку для скрінрідера (`aria-label`). */
  label?: string;
  /** Чи рядок стоїть одразу після завантаження. Відвідувач перемикає це кнопкою Pause / Play. */
  defaultPaused?: boolean;
  /** Текст кнопки, поки рядок рухається, мовою сторінки. */
  pauseLabel?: string;
  /** Текст кнопки, поки рядок стоїть, мовою сторінки. */
  playLabel?: string;
};

/**
 * Біжучий рядок: список напрямів, що повільно їде по колу справа наліво.
 * Зупиняється кнопкою Pause і, поки миша над самим рядком, наведенням. Наведення й фокус на кнопці рядок
 * не зупиняють, тож він завжди відповідає написові на кнопці. Для тих, хто вимкнув рух
 * у системі, рядок не рухається: пункти стоять кількома рядками, кнопки немає.
 */
export function Marquee({
  items,
  label = "Areas of work",
  defaultPaused = false,
  pauseLabel = "Pause",
  playLabel = "Play",
}: MarqueeProps) {
  const [paused, setPaused] = useState(defaultPaused);

  // Two identical copies: the track moves by half its width, so the loop has no seam.
  const list = (copy: boolean) => (
    <ul
      aria-label={copy ? undefined : label}
      aria-hidden={copy || undefined}
      className={
        "flex shrink-0 items-center gap-8 pr-8 motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:pr-0" +
        (copy ? " motion-reduce:hidden" : "")
      }
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 whitespace-nowrap">
          <span>{item}</span>
          <span aria-hidden="true" className="text-ink-muted">
            ·
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="flex items-center gap-6 border-y border-line py-6">
      {/* Hover pauses only the strip itself, not the button: the mouse and focus stay on the button after a
          click, so pausing on them made Play do nothing (the label said Pause while the strip stood still). */}
      <div className="group min-w-0 flex-1 overflow-hidden">
        <div
          className={
            "flex w-max text-lead md:text-heading motion-safe:animate-marquee motion-reduce:w-auto " +
            "group-hover:animation-paused" +
            (paused ? " animation-paused" : "")
          }
        >
          {list(false)}
          {list(true)}
        </div>
      </div>
      <Button variant="secondary" className="shrink-0 motion-reduce:hidden" onClick={() => setPaused(!paused)}>
        {paused ? playLabel : pauseLabel}
      </Button>
    </div>
  );
}
