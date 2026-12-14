import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  BarChart3,
  Bot,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Headphones,
  Pause,
  Play,
  Plug,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Eyebrow } from "@/components/blocks";
import { CountryFlag } from "@/components/CountryFlag";
import {
  contactCenterReferences,
  countryNames,
  crmErpReferences,
  telecomOperators,
  type TechReference,
} from "@/lib/tech-ecosystem";

/** True once the element has entered the viewport; stays true afterwards. */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"ssr" | "pending" | "shown">("ssr");
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setState("shown");
    setState("pending");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, state] as const;
}

/** Fades content in the first time it scrolls into view; visible without scripts. */
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [ref, state] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} data-reveal={state === "ssr" ? undefined : state} className={className}>
      {children}
    </div>
  );
}

function Counter({ value, label }: { value: number; label: string }) {
  const [ref, state] = useSeen<HTMLDivElement>();
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (state !== "shown") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [state, value]);
  return (
    <div
      ref={ref}
      className="min-w-0 rounded-2xl border border-line bg-card p-5 text-center shadow-elevate"
    >
      <p
        data-no-translate
        data-testid="eco-counter"
        className="bg-linear-to-r from-blue to-accent bg-clip-text font-mono text-[clamp(2.4rem,6vw,3.6rem)] font-extrabold leading-none tracking-tight text-transparent tabular-nums"
      >
        +{shown}
      </p>
      <p className="mt-2 text-[13.5px] font-semibold leading-snug text-foreground">{label}</p>
    </div>
  );
}

function BrandCard({ brand, hidden }: { brand: TechReference; hidden: boolean }) {
  const country = countryNames[brand.country] ?? brand.country;
  return (
    <li className="flex shrink-0">
      <a
        href={brand.website}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        className={`group relative flex flex-col items-center gap-2 rounded-2xl border px-3 pb-3 pt-5 shadow-sm transition duration-300 hover:z-10 hover:-translate-y-1 hover:scale-105 hover:shadow-elevate ${
          brand.featured
            ? "w-52 border-accent bg-accent/10 ring-2 ring-accent/35"
            : "w-36 border-line bg-card hover:border-blue/40"
        }`}
      >
        <span title={country} className="absolute right-2 top-2 block">
          <CountryFlag code={brand.country} className="h-3 w-[18px] rounded-[2px] ring-1 ring-foreground/10" />
          <span className="sr-only">{country}</span>
        </span>
        <span className="flex h-12 w-full items-center justify-center rounded-lg bg-card">
          <img
            src={brand.logo}
            alt={hidden ? "" : `${brand.name} logo`}
            width={brand.featured ? 180 : 104}
            height={40}
            loading="lazy"
            decoding="async"
            data-no-translate
            className={`h-10 w-auto object-contain ${brand.featured ? "max-w-[180px]" : "max-w-[104px]"}`}
          />
        </span>
        <span
          data-no-translate
          className="line-clamp-2 text-center text-[12.5px] font-semibold leading-tight text-foreground"
        >
          {brand.name}
        </span>
        {brand.featured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10.5px] font-semibold text-accent-foreground">
            <Sparkles className="size-3 shrink-0" aria-hidden />
            Featured solution
          </span>
        )}
        {brand.status === "official-partner" && (
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-foreground">
            <BadgeCheck className="size-3 shrink-0 text-accent" aria-hidden />
            Official partner
          </span>
        )}
      </a>
    </li>
  );
}

const controlClass =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-card text-foreground shadow-sm transition-colors hover:border-blue/50";

/** Reusable infinite logo banner. Edit its references in src/lib/tech-ecosystem.ts. */
export function LogoMarquee({
  title,
  subtitle,
  brands,
  playing,
  onTogglePlaying,
}: {
  title: string;
  subtitle: string;
  brands: TechReference[];
  playing: boolean;
  onTogglePlaying: () => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const held = useRef(false); // pointer or keyboard focus is on the banner
  const nudge = useRef(0); // pixels still to travel after a previous/next press
  const releaseTimer = useRef<number | undefined>(undefined);

  // The banner advances by scrolling, so swiping, the arrows and the automatic
  // movement all act on the same position and never fight each other.
  useEffect(() => {
    let last = performance.now();
    let carry = 0;
    let frame = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const el = viewport.current;
      const track = el?.firstElementChild;
      if (el && track) {
        const half = track.scrollWidth / 2;
        let delta = 0;
        if (nudge.current !== 0) {
          delta = Math.sign(nudge.current) * Math.min(Math.abs(nudge.current), dt * 1.4);
          nudge.current -= delta;
        } else if (playingRef.current && !held.current) {
          delta = dt * 0.04;
        }
        carry += delta;
        const whole = Math.trunc(carry);
        if (whole !== 0 && half > 0) {
          carry -= whole;
          let x = el.scrollLeft + whole;
          if (x >= half) x -= half;
          if (x < 0) x += half;
          el.scrollLeft = x;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(releaseTimer.current);
    };
  }, []);

  const hold = () => {
    window.clearTimeout(releaseTimer.current);
    held.current = true;
  };
  const release = (delay = 0) => {
    window.clearTimeout(releaseTimer.current);
    releaseTimer.current = window.setTimeout(() => {
      held.current = false;
    }, delay);
  };
  const step = (direction: 1 | -1) => {
    const width = viewport.current?.clientWidth ?? 640;
    nudge.current += direction * Math.max(160, Math.round(width * 0.7));
  };

  return (
    <Reveal className="mt-12">
      <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          <h3 className="text-balance text-[clamp(1.2rem,2.4vw,1.5rem)] font-bold tracking-tight text-foreground">
            {title}
          </h3>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">{subtitle}</p>
        </div>
        <div dir="ltr" className="flex gap-2" data-testid="eco-controls">
          <button type="button" aria-label="Previous logos" onClick={() => step(-1)} className={controlClass}>
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause banners" : "Play banners"}
            onClick={onTogglePlaying}
            className={controlClass}
          >
            {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
          </button>
          <button type="button" aria-label="Next logos" onClick={() => step(1)} className={controlClass}>
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      <div
        ref={viewport}
        dir="ltr"
        role="region"
        aria-label={title}
        tabIndex={0}
        data-playing={playing}
        data-testid="eco-marquee"
        onMouseEnter={hold}
        onMouseLeave={() => release()}
        onFocus={hold}
        onBlur={() => release()}
        onTouchStart={hold}
        onTouchEnd={() => release(2500)}
        className="eco-marquee -mx-6 mt-4 px-6 py-4"
      >
        <div className="eco-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 gap-4 pr-4">
              {brands.map((b) => (
                <BrandCard key={b.name} brand={b} hidden={copy} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

const expertise: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Globe2, title: "International technology expertise", text: "Reference solutions across all five continents." },
  { icon: Plug, title: "API integration & interconnection", text: "A connection between your business software and our infrastructure." },
  { icon: Bot, title: "Artificial intelligence & automation", text: "AI agents serving the productivity of your teams." },
  { icon: Headphones, title: "Omnichannel communication", text: "Phone, SMS, WhatsApp, email, chat and social networks." },
  { icon: ShieldCheck, title: "Security & confidentiality", text: "Data protection, secured exchanges and traceability." },
  { icon: BarChart3, title: "Performance & real-time reporting", text: "Team steering, indicator tracking and continuous optimisation." },
];

/** Homepage section: counters, three scrolling logo banners, expertise cards and a contact call. */
export function TechEcosystem() {
  const [playing, setPlaying] = useState(false);
  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const toggle = () => setPlaying((p) => !p);

  return (
    <section className="section-wash-blue py-12 md:py-16" data-testid="tech-ecosystem">
      <Reveal>
        <div className="max-w-3xl">
          <Eyebrow>Technology ecosystem</Eyebrow>
          <h2 className="text-balance text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-tight tracking-tight text-foreground">
            Our international technology ecosystem
          </h2>
          <p className="mt-4 text-[18px] font-semibold leading-snug text-blue">
            The world's leading technologies at the service of your performance.
          </p>
          <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted-foreground">
            Optiline Mada supports companies in operating and integrating international telecommunication, customer relationship management and contact-center technologies. Our technology expertise adapts to your environment, your business tools and your ambitions.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Counter value={telecomOperators.length} label="telephone operators and providers" />
          <Counter value={crmErpReferences.length} label="CRM & ERP platforms" />
          <Counter value={contactCenterReferences.length} label="contact-center solutions" />
        </div>
      </Reveal>

      <div>
        <LogoMarquee
          title="The world's major telecommunication infrastructures"
          subtitle="International connectivity at the service of your communications."
          brands={telecomOperators}
          playing={playing}
          onTogglePlaying={toggle}
        />
        <LogoMarquee
          title="The world's leading business management and customer relationship solutions"
          subtitle="Your business tools, our technology expertise."
          brands={crmErpReferences}
          playing={playing}
          onTogglePlaying={toggle}
        />
        <LogoMarquee
          title="International contact-center management technologies"
          subtitle="Omnichannel solutions for a high-performing customer experience."
          brands={contactCenterReferences}
          playing={playing}
          onTogglePlaying={toggle}
        />
      </div>

      <Reveal className="mt-14">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="group flex min-w-0 gap-4 rounded-2xl border border-line bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-elevate"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue to-accent text-accent-foreground">
                <Icon className="eco-float size-6" aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="text-[16px] font-bold leading-snug tracking-tight text-foreground">{title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12">
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 text-navy-foreground shadow-elevate md:px-12 md:py-12">
          <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-blue via-accent to-coral" />
          <h3 className="max-w-3xl text-balance text-[clamp(1.4rem,3vw,2.1rem)] font-extrabold leading-tight tracking-tight">
            Already using a phone solution, a CRM, an ERP or contact-center software?
          </h3>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-navy-foreground/75">
            Our teams support you in integrating your technology environment and deploying your outsourced operations.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-md bg-accent px-6 py-3.5 text-[15px] font-semibold text-accent-foreground transition hover:brightness-110"
            >
              Let's talk about your project
            </Link>
            <Link
              to="/contact"
              className="rounded-md border border-navy-foreground/25 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:bg-navy-foreground/10"
            >
              Talk to a technology expert
            </Link>
          </div>
        </div>
      </Reveal>

      <p className="mt-6 text-[12px] leading-relaxed text-muted-foreground">
        Reference technology ecosystem. Integrations, compatibilities and partnerships depending on the solutions and projects.
      </p>
    </section>
  );
}
