"use client";

import Link from "next/link";
import {
  useId,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";
export type ButtonWidth = "auto" | "mobile" | "always";
/** Фон, на якому стоїть кнопка: сторінка, світла смуга чи смуга `accent`. */
export type ButtonBackground = "canvas" | "surface" | "accent";

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & {
  /** Текст кнопки. Коротка дія дієсловом: «View case studies», «Download CV». */
  children: ReactNode;
  /** `primary` — головна дія (заливка `accent`); `secondary` — другорядна (без заливки, межа `ink-muted`). */
  variant?: ButtonVariant;
  /** `md` — звичайна (текст `text-button`); `lg` — велика (текст `text-lead`). */
  size?: ButtonSize;
  /**
   * Адреса, куди веде кнопка. З нею кнопка стає посиланням (`<a>`) з тим самим виглядом:
   * для переходу на сторінку, до розділу (`#works`) чи на файл. Без неї — `<button>` для дії на місці.
   */
  href?: string;
  /**
   * Лише разом із `href`: завантажити файл замість відкрити його (атрибут `download`).
   * `true` — з назвою файлу з адреси; рядок — з цією назвою.
   */
  download?: boolean | string;
  /**
   * Вимикає кнопку. Кнопка лишається у фокусі й читається скрінрідером:
   * ставиться `aria-disabled="true"`, а не атрибут `disabled`; натискання ігнорується.
   * Вимкнена кнопка завжди `<button>`, навіть якщо передано `href`.
   */
  disabled?: boolean;
  /**
   * Пояснення, чому кнопка вимкнена. Показується під кнопкою лише коли `disabled`
   * і зв'язане з нею через `aria-describedby`.
   */
  disabledReason?: string;
  /**
   * Ширина: `auto` — за текстом; `mobile` — на всю ширину на телефоні (до `md`), далі за текстом;
   * `always` — завжди на всю ширину контейнера.
   */
  fullWidth?: ButtonWidth;
  /**
   * Фон під кнопкою (лише для `secondary`): `canvas` — сторінка (за замовчуванням); `surface` — світла смуга,
   * наведення заливає `canvas`, бо `surface` злилося б із фоном; `accent` — смуга `accent`: межа, текст і контур
   * фокусу `canvas`, наведення — заливка `canvas` з текстом `accent`. `primary` ставити лише на `canvas` чи `surface`.
   */
  on?: ButtonBackground;
  /** Посилання на сам елемент (`<button>` або `<a>`), наприклад щоб повернути на нього фокус. */
  ref?: Ref<HTMLButtonElement>;
};

// The focus ring colour (outline-ink, outline-canvas on accent) stays on all the time (invisible without a width),
// so the transition doesn't animate it. One soft 200 ms transition for colour and the press (scale), ease-out.
const base =
  "inline-flex items-center justify-center rounded-control font-sans transition duration-200 ease-out " +
  "focus-visible:outline-2 focus-visible:outline-offset-2";

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-4 text-button",
  lg: "px-8 py-3 text-lead font-medium",
};

// The secondary border is an inset ring, so it doesn't change the button size:
// both variants have the same height. Keyboard focus takes the hover colour too; a press shrinks the button a
// little (only when motion is allowed). The disabled look has none of these.
const press = "motion-safe:active:scale-97";
const primary = `outline-ink bg-accent text-canvas hover:bg-ink focus-visible:bg-ink active:bg-ink ${press} cursor-pointer`;
// secondary by the background it stands on (on): the hover fill must differ from that background.
const secondary: Record<ButtonBackground, string> = {
  canvas: `outline-ink ring-2 ring-inset ring-ink-muted text-accent hover:bg-surface focus-visible:bg-surface active:bg-surface ${press} cursor-pointer`,
  surface: `outline-ink ring-2 ring-inset ring-ink-muted text-accent hover:bg-canvas focus-visible:bg-canvas active:bg-canvas ${press} cursor-pointer`,
  accent:
    `outline-canvas ring-2 ring-inset ring-canvas text-canvas hover:bg-canvas hover:text-accent ` +
    `focus-visible:bg-canvas focus-visible:text-accent active:bg-canvas active:text-accent ${press} cursor-pointer`,
};

// The button itself and, with a disabledReason, the wrapper that holds it and the reason.
const widths: Record<ButtonWidth, { button: string; wrapper: string }> = {
  auto: { button: "", wrapper: "inline-flex" },
  mobile: { button: "w-full md:w-auto", wrapper: "flex w-full md:inline-flex md:w-auto" },
  always: { button: "w-full", wrapper: "flex w-full" },
};

const disabledLook = "outline-ink bg-surface text-ink-muted cursor-not-allowed";

/**
 * Кнопка дизайн-системи: одна дія на сайті-портфоліо.
 * Два варіанти (`primary`, `secondary`), два розміри (`md`, `lg`), кути `rounded-control`;
 * `secondary` підлаштовується під фон, на якому стоїть (`on`: `canvas`, `surface`, `accent`).
 * З `href` — посилання з виглядом кнопки. Вимкнений стан — через `aria-disabled`, з поясненням під кнопкою.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  download,
  disabled = false,
  disabledReason,
  fullWidth = "auto",
  on = "canvas",
  type = "button",
  className,
  onClick,
  ref,
  "aria-describedby": describedBy,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const describedByIds = [describedBy, showReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined;

  const classes = [
    base,
    sizes[size],
    widths[fullWidth].button,
    disabled ? disabledLook : variant === "primary" ? primary : secondary[on],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Link mode: same look, but an <a>. A download or a file goes through a plain <a>,
  // pages and sections through next/link.
  if (href && !disabled) {
    const anchorProps = {
      ...(rest as AnchorHTMLAttributes<HTMLAnchorElement>),
      className: classes,
      "aria-describedby": describedByIds,
      onClick: onClick as unknown as AnchorHTMLAttributes<HTMLAnchorElement>["onClick"],
      ref: ref as unknown as Ref<HTMLAnchorElement>,
    };
    return download ? (
      <a {...anchorProps} href={href} download={download}>
        {children}
      </a>
    ) : (
      <Link {...anchorProps} href={href}>
        {children}
      </Link>
    );
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      // aria-disabled doesn't block clicks or form submits by itself.
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const button = (
    <button
      {...rest}
      ref={ref}
      type={type}
      className={classes}
      aria-disabled={disabled || undefined}
      aria-describedby={describedByIds}
      onClick={handleClick}
    >
      {children}
    </button>
  );

  if (!showReason) return button;

  return (
    <span className={`${widths[fullWidth].wrapper} flex-col items-start gap-2`}>
      {button}
      <span id={reasonId} className="text-caption text-ink-muted">
        {disabledReason}
      </span>
    </span>
  );
}
