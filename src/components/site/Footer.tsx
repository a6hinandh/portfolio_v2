"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { animate, m, useReducedMotion } from "framer-motion";
import { ForgeBackdrop } from "@/components/forge/ForgeBackdrop";
import { strike, strikeAt } from "@/components/forge/Sparks";
import { EASE } from "@/components/motion";
import { navLinks } from "@/lib/nav";
import type { Profile } from "@/lib/content";
import { Arrow } from "@/components/Arrow";

type Status = "idle" | "sending" | "sent" | "failed";

/**
 * Messages go out through EmailJS, straight from the visitor's browser, so there
 * is no server to keep awake. (Render's free plan blocks outgoing mail, which is
 * why the old Express contact service can't send.) These IDs are public by design.
 */
const EMAILJS = { service: "service_ihmcgbi", template: "template_xu0i83e", publicKey: "UXxxfoSmDyuo1D3z-" };

// The envelope's flap, open above the body and folded shut over it.
const FLAP_OPEN = "M6 22 L32 4 L58 22";
const FLAP_SHUT = "M6 22 L32 40 L58 22";
const SEAL = 1000; // ms until the sealed envelope drops
const FALL = 700; // ms the drop takes

const EXAMPLES = [
  "a tool that turns lecture notes into flashcards",
  "an app that finds a quiet study spot on campus",
  "a dashboard for a hackathon this weekend",
  "an AI agent that reads my inbox for deadlines",
];

/**
 * The furnace. Everything on the site came out of here, and this is where a
 * new idea goes in: type it, say who you are, throw it in, and it arrives in my
 * inbox. If sending fails, the address is right there.
 */
export function Footer({ site }: { site: Pick<Profile, "name" | "email" | "location" | "version" | "socials"> }) {
  const reduce = useReducedMotion();
  const [idea, setIdea] = useState("");
  // The send animation: the form folds into an envelope, which then drops into the fire.
  const [envelope, setEnvelope] = useState<{ stage: "seal" | "fall"; drop: number } | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mouthRef = useRef<HTMLDivElement>(null);
  const furnaceRef = useRef<HTMLDivElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLButtonElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  // A typed-out placeholder, so the field shows what kind of thing belongs in it.
  useEffect(() => {
    if (reduce) return;
    let ex = 0;
    let ch = 0;
    let deleting = false;
    let t = 0;
    const tick = () => {
      const word = EXAMPLES[ex];
      if (!deleting) {
        ch++;
        if (ch > word.length) {
          deleting = true;
          t = window.setTimeout(tick, 1800);
          return;
        }
      } else {
        ch--;
        if (ch === 0) {
          deleting = false;
          ex = (ex + 1) % EXAMPLES.length;
        }
      }
      setHint(word.slice(0, ch));
      t = window.setTimeout(tick, deleting ? 22 : 48);
    };
    t = window.setTimeout(tick, 600);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const shake = (focus?: HTMLInputElement | null) => {
    if (formRef.current) animate(formRef.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.4 });
    focus?.focus();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const text = idea.trim();
    const from = email.trim();
    if (!text) return shake(inputRef.current);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) return shake(emailRef.current);

    setStatus("sending");

    // A filled honeypot means a bot: play the animation, send nothing.
    const request = trap
      ? Promise.resolve(true)
      : fetch("https://api.emailjs.com/api/v1.0/email/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: EMAILJS.service,
            template_id: EMAILJS.template,
            user_id: EMAILJS.publicKey,
            template_params: { name: name.trim() || "Someone from the portfolio", email: from, message: text },
          }),
          signal: AbortSignal.timeout(20_000),
        })
          .then((r) => r.ok)
          .catch(() => false);

    // The fire takes at least as long as the animation, however fast the server is.
    const shown = new Promise((r) => window.setTimeout(r, reduce ? 0 : SEAL + FALL + 450));
    Promise.all([request, shown]).then(([ok]) => {
      setEnvelope(null);
      if (ok) {
        setIdea("");
        setSentTo(from);
        setStatus("sent");
        setName("");
        setEmail("");
      } else {
        setStatus("failed");
      }
    });

    if (reduce) return;

    // Fold the form into an envelope, seal it, then drop it to the fire's edge.
    const desk = deskRef.current?.getBoundingClientRect();
    const mouth = mouthRef.current?.getBoundingClientRect();
    const drop = desk && mouth ? mouth.top - desk.top - 10 : 320;
    setEnvelope({ stage: "seal", drop });
    window.setTimeout(() => setEnvelope({ stage: "fall", drop }), SEAL);

    // It lands: the fire flares and throws sparks up along its whole width.
    window.setTimeout(() => {
      if (furnaceRef.current) {
        animate(furnaceRef.current, { scaleY: [1, 1.3, 1], opacity: [0.85, 1, 0.85] }, { duration: 1.2, ease: EASE });
      }
      const r = mouthRef.current?.getBoundingClientRect();
      if (r) {
        for (let i = 0; i < 6; i++) {
          window.setTimeout(
            () => strike({ x: r.left + r.width * (0.15 + Math.random() * 0.7), y: r.top, count: 22, power: 1.4, spread: Math.PI * 0.7 }),
            i * 80,
          );
        }
      }
    }, SEAL + FALL - 120);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      strikeAt(copyRef.current, { count: 24, power: 1, spread: Math.PI * 1.6 });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer id="contact" data-stage="Furnace" className="no-print relative isolate mt-auto overflow-hidden">
      {/* The fire: a bed of heat along the whole bottom edge, brightest in a few
          places along it, so it reads as a hearth rather than a spotlight. */}
      <div ref={furnaceRef} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[24rem] origin-bottom md:h-[30rem]">
        <div
          className="furnace-breathe h-full w-full origin-bottom"
          style={{
            background: [
              "radial-gradient(34% 55% at 10% 100%, rgba(255,176,122,0.4), rgba(244,87,13,0.22) 45%, transparent 80%)",
              "radial-gradient(34% 62% at 36% 100%, rgba(255,176,122,0.45), rgba(244,87,13,0.24) 45%, transparent 80%)",
              "radial-gradient(34% 62% at 64% 100%, rgba(255,176,122,0.45), rgba(244,87,13,0.24) 45%, transparent 80%)",
              "radial-gradient(34% 55% at 90% 100%, rgba(255,176,122,0.4), rgba(244,87,13,0.22) 45%, transparent 80%)",
              "linear-gradient(to top, rgba(255,214,170,0.4) 0, rgba(255,138,76,0.42) 2%, rgba(244,87,13,0.3) 14%, rgba(154,50,8,0.16) 38%, transparent 72%)",
            ].join(", "),
          }}
        />
      </div>
      <ForgeBackdrop density={1.2} intensity={1} source={{ x: 0.5, y: 1.02 }} spread={1} className="-z-10" />

      <div className="rail relative pb-10 pt-24 md:pt-36">
        <div className="mx-auto max-w-5xl text-center">
          <m.p
            className="index-label mb-8 inline-flex items-center gap-3 text-ember-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span aria-hidden className="h-px w-8 bg-ember-500/70" />
            The furnace
            <span aria-hidden className="h-px w-8 bg-ember-500/70" />
          </m.p>

          {/* The observer sits on the heading: each line starts fully clipped by its
              mask, and a clipped element never registers as in view. */}
          <m.h2
            className="font-stamp text-stamp-xl text-cream"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ staggerChildren: 0.12 }}
          >
            {["Every build here", "started as one sentence."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <m.span
                  className={`block ${i === 1 ? "text-molten" : ""}`}
                  variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
                  transition={{ duration: 0.9, ease: EASE }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </m.h2>

          <m.p
            className="mx-auto mt-6 max-w-[44ch] text-[1.05rem] text-cream-dim"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Write yours down and throw it in. It lands in my inbox, and I&apos;ll write back.
          </m.p>

          {/* The idea ------------------------------------------------------ */}
          <div ref={deskRef} className="relative mx-auto mt-10 max-w-2xl">
            <m.div
              initial={false}
              animate={envelope ? { scale: 0.25, opacity: 0, filter: "blur(6px)" } : { scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: envelope ? 0.45 : 0.6, ease: EASE }}
            >
              <form
                id="idea-form"
                ref={formRef}
                onSubmit={submit}
                className="flex items-center gap-2 rounded-full border border-cream/20 bg-ink-950/70 p-1.5 pl-5 backdrop-blur-md transition-colors focus-within:border-cream/45 md:pl-6"
              >
                <label htmlFor="idea" className="sr-only">
                  Your idea
                </label>
                <input
                  ref={inputRef}
                  id="idea"
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value);
                    if (status !== "sending") setStatus("idle");
                  }}
                  placeholder={reduce ? EXAMPLES[0] : hint || " "}
                  maxLength={240}
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent py-3 text-left text-[1rem] text-cream placeholder:text-cream-faint md:text-[1.1rem]"
                  style={{ outline: "none" }}
                />
                {/* Hot metal like the hero's button: heat rises through it on hover
                    and the arrow, floating at rest, drops toward the fire. */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  aria-label="Throw it in"
                  className="group/throw relative isolate inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-ember-500 text-ink-950 transition-[opacity,box-shadow] duration-300 hover:shadow-[0_0_28px_rgba(244,87,13,0.45)] disabled:opacity-60 sm:h-12 sm:w-auto sm:pl-6 sm:pr-5"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 translate-y-full bg-gradient-to-t from-ember-300 via-ember-200 to-white-hot transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/throw:translate-y-0 group-focus-visible/throw:translate-y-0"
                  />
                  <span aria-hidden className="hidden font-display text-[0.98rem] font-semibold tracking-[-0.01em] sm:inline">
                    {status === "sending" ? "Burning" : "Throw it in"}
                  </span>
                  <span aria-hidden className="arrow-float grid place-items-center group-hover/throw:[animation-play-state:paused]">
                    <Arrow
                      dir="down"
                      className="h-[1.15rem] w-[1.15rem] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/throw:translate-y-[3px]"
                    />
                  </span>
                </button>
              </form>

              {/* Who it's from: opens once there's an idea, so the furnace stays one line until then. */}
              <m.div
                initial={false}
                animate={idea || name || email || status === "sending" || status === "failed" ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="grid gap-2 pt-3 sm:grid-cols-2">
                  <label htmlFor="from-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="from-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    maxLength={80}
                    autoComplete="name"
                    form="idea-form"
                    className="border border-cream/15 bg-ink-950/70 px-5 py-2.5 text-[0.95rem] text-cream backdrop-blur-md transition-colors placeholder:text-cream-faint focus:border-cream/45"
                    style={{ borderRadius: 9999, outline: "none" }}
                  />
                  <label htmlFor="from-email" className="sr-only">
                    Your email, so I can reply
                  </label>
                  <input
                    ref={emailRef}
                    id="from-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "failed") setStatus("idle");
                    }}
                    placeholder="Your email, so I can reply"
                    maxLength={120}
                    autoComplete="email"
                    inputMode="email"
                    form="idea-form"
                    className="border border-cream/15 bg-ink-950/70 px-5 py-2.5 text-[0.95rem] text-cream backdrop-blur-md transition-colors placeholder:text-cream-faint focus:border-cream/45"
                    style={{ borderRadius: 9999, outline: "none" }}
                  />
                </div>
                {/* Honeypot: hidden from people, irresistible to bots. */}
                <input
                  aria-hidden
                  tabIndex={-1}
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  autoComplete="off"
                  name="website"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />
              </m.div>
            </m.div>

            {/* The envelope: the note slides in, the flap folds shut, and it drops,
                heating as it falls, into the fire. */}
            {envelope ? (
              <m.div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 -ml-8 h-16 w-16"
                initial={{ opacity: 0, scale: 0.4, y: -4, rotate: 0, color: "#f3efe8" }}
                animate={
                  envelope.stage === "seal"
                    ? { opacity: 1, scale: 1, y: 0, rotate: 0, color: "#f3efe8" }
                    : {
                        opacity: [1, 1, 0],
                        scale: 0.55,
                        y: envelope.drop,
                        rotate: 18,
                        color: ["#f3efe8", "#ffb07a", "#f4570d"],
                      }
                }
                transition={
                  envelope.stage === "seal"
                    ? { duration: 0.4, delay: 0.2, ease: EASE }
                    : { duration: FALL / 1000, ease: [0.55, 0, 0.85, 0.35] }
                }
                style={{ filter: "drop-shadow(0 0 14px rgba(244,87,13,0.55))" }}
              >
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round" className="h-full w-full overflow-visible">
                  <m.rect
                    x={16}
                    width={32}
                    height={26}
                    rx={2}
                    className="fill-ink-850"
                    initial={{ y: -14 }}
                    animate={{ y: 14 }}
                    transition={{ duration: 0.35, delay: 0.4, ease: EASE }}
                  />
                  <rect x={6} y={22} width={52} height={34} rx={3} className="fill-ink-900" />
                  <path d="M6 56 L26 38 M58 56 L38 38" strokeWidth={1.6} opacity={0.6} />
                  <m.path
                    className="fill-ink-850"
                    initial={{ d: FLAP_OPEN }}
                    animate={{ d: FLAP_SHUT }}
                    transition={{ duration: 0.3, delay: 0.75, ease: EASE }}
                  />
                </svg>
              </m.div>
            ) : null}

            <p aria-live="polite" className="index-label mt-4 min-h-5 text-cream-dim">
              {status === "sending" ? "Into the fire…" : null}
              {status === "sent" ? `It's in the fire. I'll reply to ${sentTo}.` : null}
              {status === "failed" ? (
                <>
                  The fire went out on my side. Your words are still in the box: try again, or{" "}
                  <a href={`mailto:${site.email}?body=${encodeURIComponent(idea)}`} className="u-drawn text-cream hover:text-ember-300">
                    email me directly
                  </a>
                  .
                </>
              ) : null}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="index-label text-cream-faint">Or straight to</span>
            <a href={`mailto:${site.email}`} className="u-drawn font-display text-[1.05rem] font-medium text-cream hover:text-ember-300">
              {site.email}
            </a>
            <button
              ref={copyRef}
              type="button"
              onClick={copy}
              className="index-label tap rounded-full border border-cream/20 px-4 text-cream-dim transition-colors hover:border-cream/60 hover:text-cream"
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        {/* Where the idea lands */}
        <div ref={mouthRef} aria-hidden className="mx-auto mt-24 h-px w-2/3 max-w-xl md:mt-32" />

        <div className="grid gap-6 pt-8 md:grid-cols-3">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="index-label tap u-draw text-cream-dim hover:text-cream">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-6 gap-y-1 md:justify-center">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/arrow index-label tap gap-2 text-cream-dim hover:text-cream"
              >
                <span className="u-draw">{s.label}</span> <Arrow dir="out" className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5 group-focus-visible/arrow:translate-x-0.5 group-focus-visible/arrow:-translate-y-0.5" />
              </a>
            ))}
          </div>
          <p className="index-label tap text-cream-dim md:justify-end">
            Forged by hand · {site.location} · {site.version}
          </p>
        </div>
      </div>
    </footer>
  );
}
