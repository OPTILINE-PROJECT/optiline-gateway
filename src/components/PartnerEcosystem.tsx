import { BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/blocks";
import { strategicPartners, type EcosystemBrand } from "@/lib/ecosystem";

function BrandLogo({ brand, large = false }: { brand: EcosystemBrand; large?: boolean }) {
  return (
    <span data-no-translate
      className={`flex shrink-0 items-center justify-center rounded-xl border border-line bg-card ${
        large ? "h-24 w-full p-4" : "size-14 p-2"
      }`}
    >
      <img
        src={brand.logo}
        alt={brand.name}
        width={large ? 160 : 40}
        height={large ? 64 : 40}
        loading="lazy"
        decoding="async"
        className="size-full object-contain"
      />
    </span>
  );
}

/** Homepage block: confirmed strategic partners. The wider ecosystem lives in TechEcosystem. */
export function PartnerEcosystem() {
  return (
    <section className="border-t border-border pb-10 pt-10 md:pt-14">
      <SectionHeading
        eyebrow="Strategic partnerships"
        title="Strategic Partnerships with Leading Global Operators"
        intro="Our operations rely on strategic partnerships with major telecom operators and cloud telephony providers, so your team works on proven, enterprise-grade tools."
        className="mb-10"
      />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {strategicPartners.map((b) => (
          <li
            key={b.name}
            className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-accent/40 bg-accent/6 p-5 shadow-elevate transition-transform duration-300 hover:-translate-y-1"
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-accent" />
            <div className="mb-3 flex justify-end">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
                <BadgeCheck className="size-3.5 shrink-0" aria-hidden />
                Partner
              </span>
            </div>
            <BrandLogo brand={b} large />
            <p data-no-translate className="mt-4 text-[19px] font-extrabold tracking-tight text-foreground">
              {b.name}
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{b.description}</p>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-[12px] leading-relaxed text-muted-foreground">
        All logos and trademarks belong to their respective owners.
      </p>
    </section>
  );
}
