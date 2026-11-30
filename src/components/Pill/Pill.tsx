import type { HTMLAttributes, ReactNode } from "react";

export type PillProps = HTMLAttributes<HTMLSpanElement> & {
  /** Текст пігулки: коротке твердження («I design interfaces»), до двох рядків. */
  children: ReactNode;
};

/**
 * Пігулка: статична мітка-твердження (навичка, якість). Не натискається, тому без hover і фокусу
 * і без межі `ink-muted`, щоб її не плутали з кнопкою: заливка `surface`, текст `ink`, кути `rounded-control`.
 */
export function Pill({ children, className, ...rest }: PillProps) {
  return (
    <span
      {...rest}
      className={[
        "inline-flex items-center justify-center rounded-control bg-surface px-6 py-4 text-center font-sans text-body font-medium text-ink md:text-lead",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
