import Link from "next/link";

export type LogoProps = {
  /** Куди веде логотип. За замовчуванням — на головну (`/`). */
  href?: string;
  /**
   * Логотип веде на поточну сторінку: ставить `aria-current="page"` і постійне підкреслення `accent`,
   * як в активного пункту меню. Його вмикає Navigation на головній.
   */
  current?: boolean;
  /** Що зробити при натисканні, наприклад закрити меню (Navigation). */
  onClick?: () => void;
};

// «LK» in Inter SemiBold, outlined to paths, sitting on the pocket front (viewBox 64 × 64).
const monogramPath =
  "M19.38 55L19.38 38.99L22.25 38.99L22.25 52.58L29.32 52.58L29.32 55ZM33.39 51.06L33.39 48.34Q33.91 47.5 34.41 46.77Q34.91 46.03 35.47 45.31Q36.04 44.59 36.73 43.79L40.94 38.99L44.5 38.99L37.71 46.65L37.5 46.58ZM31.32 55L31.32 38.99L34.19 38.99L34.19 43.74L34.14 47.6L34.19 49.01L34.19 55ZM41.23 55L36.13 47.47L37.94 45.31L44.61 55Z";

// outline-ink stays on all the time (invisible without a width), so transition-colors
// doesn't animate the focus ring colour. Hover on the name — same as the menu: accent and underline.
const linkClass =
  "group inline-flex items-center gap-3 rounded-control font-sans text-nav text-ink outline-ink transition-colors " +
  "hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 lg:text-heading";

export type LogoMarkProps = {
  /** Розмір знака, наприклад `size-8`. */
  className: string;
  /**
   * Тон знака. `dark` (за замовчуванням) — для фону `canvas`: передня стінка `accent`, «LK» `canvas`.
   * `light` — для темного фону `ink` (футер): задня стінка `accent`, передня `surface`, «LK» `accent`,
   * інакше кишеня зливається з фоном.
   */
  tone?: "dark" | "light";
};

/**
 * Лише знак-«кишеня» з «LK», без імені й без власного посилання — для футера, де знак та ім'я разом стоять у посиланні на головну.
 * Декоративний (`aria-hidden`). Розмір задає `className` (наприклад `size-8`). Аркуш висувається лише
 * всередині батька з класом `group` (як у Logo і в посиланні футера).
 */
export function LogoMark({ className, tone = "dark" }: LogoMarkProps) {
  const light = tone === "light";
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect width="64" height="64" rx="14" className={light ? "fill-accent" : "fill-ink"} />
      <g className="transition-transform motion-safe:group-hover:-translate-y-2 motion-safe:group-focus-visible:-translate-y-2">
        <rect x="12" y="12" width="40" height="45" rx="5" className="fill-canvas" />
        <rect x="18" y="17" width="18" height="3" rx="1.5" className="fill-accent" />
        <rect x="18" y="22" width="26" height="3" rx="1.5" className="fill-line" />
      </g>
      <path d="M0 42Q0 26 16 26H48Q64 26 64 42V50Q64 64 50 64H14Q0 64 0 50Z" className={light ? "fill-surface" : "fill-accent"} />
      <path d={monogramPath} className={light ? "fill-accent" : "fill-canvas"} />
    </svg>
  );
}

/**
 * Логотип сайту — знак-«кишеня» і ім'я «Liudmyla Khlystun».
 * Знак повторює обкладинку кейсу (WorkCard), але в темних кольорах: задня стінка `ink`, аркуш `canvas`
 * з рядками `accent` і `line`, передня стінка `accent` (мокко) зі світлими літерами «LK» (`canvas`). При наведенні й фокусі аркуш висувається, як у картці.
 * Увесь логотип — одне посилання; знак декоративний, скрінрідер чує лише ім'я.
 * На поточній сторінці (`current`) — `aria-current="page"` і постійне підкреслення, як в активного пункту меню.
 */
export function Logo({ href = "/", current = false, onClick }: LogoProps) {
  return (
    <Link href={href} aria-current={current ? "page" : undefined} onClick={onClick} className={linkClass}>
      <LogoMark className="size-10 lg:size-12" />
      <span className={current ? "link-underline decoration-accent" : "group-hover:link-underline"}>Liudmyla Khlystun</span>
    </Link>
  );
}
