"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo/Logo";

export type NavigationItem = {
  /** Текст пункту меню. */
  label: string;
  /** Адреса сторінки (`/about`) або якір розділу головної (`/#cases`). */
  href: string;
};

export type NavigationProps = {
  /** Пункти меню після імені, зліва направо. За замовчуванням — About, Works, Contact. */
  items?: NavigationItem[];
  /**
   * Блок після пунктів, наприклад перемикач мов: від `lg` — у рядку праворуч від пунктів,
   * на вужчому екрані — у відкритому меню під пунктами.
   */
  extra?: ReactNode;
  /** Доступна назва кнопки меню (`aria-label`); на кнопці лише іконка. */
  menuLabel?: string;
  /** Назва навігації для скрінрідера (`aria-label`). */
  ariaLabel?: string;
  /** Куди веде ім'я (логотип): головна сторінка мовою сайту, `/` або `/de`. */
  homeHref?: string;
};

export const defaultNavigationItems: NavigationItem[] = [
  { label: "About", href: "/about" },
  { label: "Works", href: "/#cases" },
  { label: "Contact", href: "/contact" },
];

// outline-ink stays on all the time (invisible without a width), so transition-colors
// doesn't animate the focus ring colour. In the open menu each link is a block with py-2:
// 24 px text × 1.2 + 2 × 8 px = 44.8 px tall, the full panel wide.
const linkBase =
  "block rounded-control py-2 text-nav outline-ink transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 lg:inline lg:py-0";

const linkState = (active: boolean) =>
  active ? "text-ink link-underline decoration-accent" : "text-ink hover:text-accent hover:link-underline";

// Same look as Button `secondary`, but square: a 24 px icon with p-3 gives a 48 × 48 px target.
const toggleClass =
  "group inline-flex cursor-pointer items-center justify-center rounded-control p-3 text-ink outline-ink " +
  "ring-2 ring-inset ring-ink-muted transition-colors hover:bg-surface " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden";

// Below lg — a panel over the content (shown only while open); from lg — a plain row.
const panelBase =
  "absolute right-0 top-full z-10 mt-2 flex-col gap-6 rounded-card border border-line bg-canvas p-8 " +
  "lg:static lg:mt-0 lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:p-0";

/**
 * Навігація сайту: ім'я (логотип) → `/` і пункти меню.
 * Активний пункт визначається за адресою (`usePathname`) і отримує `aria-current="page"`.
 * Від `lg` — ім'я зліва й рядок пунктів праворуч; на вужчому екрані — ім'я зліва й кнопка меню праворуч
 * (патерн disclosure): меню відкривається поверх сторінки, Escape закриває його й повертає фокус на кнопку,
 * а зміна адреси чи натискання пункту закриває меню.
 */
export function Navigation({
  items = defaultNavigationItems,
  extra,
  menuLabel = "Menu",
  ariaLabel = "Main",
  homeHref = "/",
}: NavigationProps) {
  const pathname = usePathname();
  // The menu remembers the address it was opened on, so it is closed as soon as the address changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  const listId = useId();
  const rootRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOn(null);
        toggleRef.current?.focus();
      }
    };
    // Clicking anywhere outside the navigation closes the menu too.
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpenOn(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <nav ref={rootRef} aria-label={ariaLabel} className="relative flex items-center justify-between gap-6 font-sans">
      <Logo href={homeHref} current={pathname === homeHref} onClick={close} />

      <button
        ref={toggleRef}
        type="button"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpenOn(open ? null : pathname)}
        className={toggleClass}
      >
        {/* The icon follows aria-expanded: three lines when closed, a cross when open. */}
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 group-aria-expanded:hidden">
          <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="hidden size-6 group-aria-expanded:block">
          <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Closed menu: display none, so Tab skips its links; the list stays in the page for aria-controls. */}
      <div className={`${open ? "flex" : "hidden"} ${panelBase}`}>
        <ul id={listId} className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-8">
          {items.map((item) => {
            const active = item.href === pathname;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${linkBase} ${linkState(active)}`}
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        {extra}
      </div>
    </nav>
  );
}
