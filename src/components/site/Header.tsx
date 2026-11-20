"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { EASE } from "@/components/motion";
import { navLinks } from "@/lib/nav";
import { getLenis } from "@/components/site/SmoothScroll";

export function Header({ name, handle }: { name: string; handle: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const heat = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 16);
    setHidden(y > prev && y > 240);
  });

  // Close the menu on navigation, including back/forward.
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  // While the menu is open it's a dialog: scroll lock, Escape, focus kept inside.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    getLenis()?.stop();
    const toggle = toggleRef.current;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = [toggle, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && i === items.length - 1) {
        e.preventDefault();
        items[0].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <m.header
        className="no-print fixed inset-x-0 top-0 z-[80]"
        initial={false}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <div
          className={`transition-[background-color,backdrop-filter] duration-500 ${
            scrolled || open ? "bg-ink-950/75 backdrop-blur-md" : ""
          }`}
        >
          <div className="rail flex h-16 items-center justify-between gap-6">
            <Link href="/" className="group/mark roll tap gap-2.5" aria-label={`${name}, home`}>
              <Image
                src="/logo.png"
                alt=""
                width={22}
                height={22}
                priority
                className="h-[22px] w-[22px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/mark:rotate-[-8deg] group-hover/mark:scale-110"
              />
              <span className="font-mono text-[0.95rem] font-medium tracking-tight text-cream">
                <RollText text={handle} />
              </span>
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 md:flex"
              onPointerLeave={() => setHovered(null)}
            >
              {navLinks.map((l) => {
                const active = isActive(l.href);
                const lit = hovered ? hovered === l.href : active;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    onPointerEnter={() => setHovered(l.href)}
                    onFocus={() => setHovered(l.href)}
                    onBlur={() => setHovered(null)}
                    className={`roll index-label tap relative isolate px-4 transition-colors duration-300 ${
                      lit ? "text-cream" : "text-cream-dim"
                    }`}
                  >
                    {lit ? (
                      <m.span
                        layoutId="nav-heat"
                        aria-hidden
                        className="pointer-events-none absolute inset-x-1 inset-y-1.5 -z-10 rounded-full"
                        style={{
                          background:
                            "radial-gradient(60% 85% at 50% 100%, rgba(244,87,13,0.28), rgba(244,87,13,0.07) 55%, transparent 78%)",
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <RollText text={l.label} />
                    {active ? (
                      <span
                        aria-hidden
                        className="ember-breathe absolute left-1/2 top-[calc(100%-0.85rem)] h-1 w-1 -translate-x-1/2 rounded-full bg-ember-500"
                      />
                    ) : null}
                  </Link>
                );
              })}
              {/* The one call to action behaves differently from the links: every
                  few seconds a glint of heat runs through it so it gets noticed,
                  and on hover the letters catch one after another and lift. */}
              <a href="#contact" className="heat-cta index-label tap relative ml-4 pl-2" aria-label="Start a build">
                <span aria-hidden className="heat-cta-glow" />
                {Array.from("Start a build").map((ch, i) => (
                  <span key={i} aria-hidden className="heat-char" style={{ "--i": i } as CSSProperties}>
                    {ch === " " ? " " : ch}
                  </span>
                ))}
              </a>
            </nav>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
              className="index-label tap -mr-2 gap-3 px-2 text-cream md:hidden"
            >
              {open ? "Close" : "Menu"}
              <span aria-hidden className="relative h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
        {/* The page's temperature: how far into the workshop you are. */}
        <m.div
          aria-hidden
          className="h-[2px] origin-left bg-gradient-to-r from-ember-800 via-ember-500 to-white-hot"
          style={{ scaleX: heat }}
        />
      </m.header>

      <AnimatePresence>
        {open ? (
          <m.div
            id="menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col bg-ink-950 pt-24 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
              style={{ background: "radial-gradient(80% 70% at 50% 100%, rgba(244,87,13,0.28), transparent 70%)" }}
            />
            <nav aria-label="Mobile" className="rail relative flex flex-col">
              {[{ label: "Home", href: "/" }, ...navLinks, { label: "Contact", href: "#contact" }].map((l, i) => (
                <m.div
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12 + i * 0.05, ease: EASE }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className={`font-stamp text-[3rem] leading-none ${isActive(l.href) && l.href !== "#contact" ? "text-molten" : "text-cream"}`}>
                      {l.label}
                    </span>
                    <span className="index-label text-cream-faint">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </m.div>
              ))}
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

/**
 * Text that rolls on hover: each character slides up and is replaced by its
 * twin from below, one after another, so the word turns over like a wave.
 * Driven by the `.roll` parent's hover/focus state in CSS.
 */
function RollText({ text, hot = false }: { text: string; hot?: boolean }) {
  return (
    <span className="roll-text relative inline-flex overflow-hidden" aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="roll-char relative inline-block"
          style={{ "--i": i } as CSSProperties}
        >
          <span className="block">{ch === " " ? " " : ch}</span>
          <span className={`absolute left-0 top-full block ${hot ? "text-molten" : "text-ember-300"}`}>
            {ch === " " ? " " : ch}
          </span>
        </span>
      ))}
    </span>
  );
}
