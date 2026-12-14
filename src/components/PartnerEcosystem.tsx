import { BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/blocks";
import { CountryFlag } from "@/components/CountryFlag";
import {
  contactCenterPlatforms,
  crmErpPlatforms,
  strategicPartners,
  type EcosystemBrand,
} from "@/lib/ecosystem";

function BrandLogo({ brand, large = false }: { brand: EcosystemBrand; large?: boolean }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-xl border border-line bg-card ${
        large ? "size-16 p-3" : "size-11 p-2"
      }`}
    >
      <img
        src={brand.logo}
        alt=""
        width={large ? 40 : 28}
        height={large ? 40 : 28}
        loading="lazy"
        decoding="async"
        className="size-full object-contain"
      />
    </span>
  );
}

function Origin({ brand }: { brand: EcosystemBrand }) {
  return (
    <span className="flex min-w-0 items-center gap-1.5 text-[12px] text-muted-foreground">
      <CountryFlag code={brand.flag} className="h-3 w-[18px] shrink-0 rounded-[2px]" />
      <span className="min-w-0 truncate">{brand.country}</span>
    </span>
  );
}

function PlatformGrid({ title, intro, brands }: { title: string; intro: string; brands: EcosystemBrand[] }) {
  return (
    <div className="mt-12">
      <h3 className="text-[19px] font-bold tracking-tight text-foreground">{title}</h3>
      <p className="mt-1.5 max-w-3xl text-[14px] leading-relaxed text-muted-foreground">{intro}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {brands.map((b) => (
          <li
            key={b.name}
            className="flex min-w-0 flex-col rounded-xl border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-elevate"
          >
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
              <BrandLogo brand={b} />
              <div className="min-w-0">
                <p data-no-translate className="text-[14.5px] font-bold leading-tight tracking-tight text-foreground">
                  {b.name}
                </p>
                <Origin brand={b} />
              </div>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">{b.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Homepage block: confirmed strategic partners first, then the tools teams operate in. */
export function PartnerEcosystem() {
  return (
    <section className="border-t border-border py-10 md:py-14">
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
            <div className="flex items-start justify-between gap-3">
              <BrandLogo brand={b} large />
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
                <BadgeCheck className="size-3.5 shrink-0" aria-hidden />
                Partner
              </span>
            </div>
            <p data-no-translate className="mt-4 text-[19px] font-extrabold tracking-tight text-foreground">
              {b.name}
            </p>
            <Origin brand={b} />
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{b.description}</p>
          </li>
        ))}
      </ul>

      <PlatformGrid
        title="Top 10 CRM & ERP platforms"
        intro="Your team works directly in your business tools. These are the CRM and ERP platforms most widely used worldwide."
        brands={crmErpPlatforms}
      />
      <PlatformGrid
        title="Top 10 contact-center software platforms"
        intro="Our agents can operate on the leading contact-center solutions used around the world."
        brands={contactCenterPlatforms}
      />

      <p className="mt-6 text-[12px] leading-relaxed text-muted-foreground">
        All logos and trademarks belong to their respective owners. CRM, ERP and contact-center platforms are listed as tools our teams can work in.
      </p>
    </section>
  );
}
