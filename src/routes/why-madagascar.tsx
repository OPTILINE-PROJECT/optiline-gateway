import { BadgeCheck, CheckCircle2 } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { PhotoGallery, PhotoBanner } from "@/components/PhotoGallery";
import worldNetworkMap from "@/assets/globe-europe.jpg";
import { CTASection, ListGrid, PageHero, SectionHeading } from "@/components/blocks";
import { continuityPoints, internationalStandards, securityPoints, whyMadagascar } from "@/lib/content";

export const Route = createFileRoute("/why-madagascar")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Why Madagascar for Outsourcing — Optiline Mada" },
      {
        name: "description",
        content:
          "Skilled multilingual workforce, competitive operating costs and European time-zone compatibility: why Madagascar is a professional outsourcing destination.",
      },
      { property: "og:title", content: "Why Madagascar? — Optiline Mada" },
      {
        property: "og:description",
        content: "A professional, competitive outsourcing destination for international businesses.",
      },
      { property: "og:url", content: "/why-madagascar" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/why-madagascar" }],
  }),
  component: WhyMadagascarPage,
});

function WhyMadagascarPage() {
  return (
    <>
      <PageHero
        eyebrow="Why Madagascar"
        title="Local Talent. International Standards."
        intro="Madagascar combines a skilled, multilingual workforce with competitive operating costs and a convenient time zone for European and international markets."
      />

      <div className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-10 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <SectionHeading title="Why companies look to Madagascar" className="mb-8" />
            <ul className="space-y-3">
              {whyMadagascar.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] text-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-[13px] font-semibold">
              <span className="rounded-md border border-line px-3.5 py-2 text-foreground">Europe</span>
              <span className="relative h-px w-8 bg-line">
                <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-accent animate-brandglow" />
              </span>
              <span className="rounded-md border border-accent/40 bg-accent/8 px-3.5 py-2 text-foreground">
                Madagascar
              </span>
              <span className="relative h-px w-8 bg-line">
                <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-blue" />
              </span>
              <span className="rounded-md border border-line px-3.5 py-2 text-foreground">
                International Markets
              </span>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-line bg-navy shadow-elevate">
              <img
                src={worldNetworkMap}
                loading="lazy"
                width={1536}
                height={1024}
                alt="World map showing Madagascar connected to international business markets"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="grid grid-cols-3 border-t border-navy-foreground/15 bg-navy px-4 py-4 text-center text-navy-foreground">
                <div className="border-r border-navy-foreground/15 px-2">
                  <span className="mx-auto mb-2 block size-2 rounded-full bg-accent animate-brandglow" />
                  <p className="text-[11px] font-semibold">Madagascar</p>
                </div>
                <div className="border-r border-navy-foreground/15 px-2">
                  <span className="mx-auto mb-2 block size-2 rounded-full bg-blue" />
                  <p className="text-[11px] font-semibold">Europe</p>
                </div>
                <div className="px-2">
                  <span className="mx-auto mb-2 block size-2 rounded-full bg-navy-foreground/70" />
                  <p className="text-[11px] font-semibold">Global markets</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border py-16 md:py-20">
          <SectionHeading
            eyebrow="International experience"
            title="Working to international business standards"
            className="mb-10"
          />
          <ListGrid items={internationalStandards} />
        </section>

        <section className="border-t border-border py-16 md:py-20">
          <SectionHeading
            eyebrow="Security"
            title="Security. Confidentiality. Professional Standards."
            intro="A secure environment and clear procedures protect your operations and your data."
            className="mb-10"
          />
          <ListGrid items={securityPoints} />
        </section>

        <section className="border-t border-border py-16 md:py-20">
          <SectionHeading
            eyebrow="Continuity"
            title="Designed for Business Continuity"
            className="mb-10"
          />
          <ListGrid items={continuityPoints} />
        </section>
        <section className="border-t border-border py-16 md:py-20">
          <SectionHeading
            eyebrow="Comparison"
            title="Madagascar vs other outsourcing destinations"
            intro="An outsourcing destination is the country where your external team is physically based — its time zone, languages and costs shape your daily collaboration."
            className="mb-10"
          />
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="bg-navy text-navy-foreground">
                  <th className="px-4 py-3.5 font-semibold">Criterion</th>
                  <th className="bg-accent px-4 py-3.5 font-bold text-accent-foreground">
                    <span className="flex items-center gap-2">
                      <BadgeCheck className="size-5 shrink-0" aria-hidden />
                      Madagascar
                    </span>
                  </th>
                  <th className="px-4 py-3.5 font-semibold">India</th>
                  <th className="px-4 py-3.5 font-semibold">Philippines</th>
                  <th className="px-4 py-3.5 font-semibold">Morocco</th>
                  <th className="px-4 py-3.5 font-semibold">Tunisia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-foreground">
                <tr>
                  <td className="px-4 py-3.5 font-medium">Time zone vs Europe</td>
                  <td className="border-x-2 border-accent/50 bg-accent/10 px-4 py-3.5 font-semibold">
                    <span className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-accent" aria-hidden />
                      <span>UTC+3 — 1–2 h ahead of Central Europe</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5">UTC+5:30</td>
                  <td className="px-4 py-3.5">UTC+8</td>
                  <td className="px-4 py-3.5">UTC+1</td>
                  <td className="px-4 py-3.5">UTC+1</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-medium">French-language talent</td>
                  <td className="border-x-2 border-accent/50 bg-accent/10 px-4 py-3.5 font-semibold">
                    <span className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-accent" aria-hidden />
                      <span>Widely spoken, administrative language</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5">Limited</td>
                  <td className="px-4 py-3.5">Limited</td>
                  <td className="px-4 py-3.5">Widely spoken</td>
                  <td className="px-4 py-3.5">Widely spoken</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-medium">English-language talent</td>
                  <td className="border-x-2 border-accent/50 bg-accent/10 px-4 py-3.5 font-semibold">
                    <span className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-accent" aria-hidden />
                      <span>Growing</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5">Extensive</td>
                  <td className="px-4 py-3.5">Extensive</td>
                  <td className="px-4 py-3.5">Moderate</td>
                  <td className="px-4 py-3.5">Moderate</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-medium">Operating cost</td>
                  <td className="border-x-2 border-accent/50 bg-accent/10 px-4 py-3.5 font-semibold">
                    <span className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-accent" aria-hidden />
                      <span>Very competitive</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5">Very competitive</td>
                  <td className="px-4 py-3.5">Very competitive</td>
                  <td className="px-4 py-3.5">Moderate</td>
                  <td className="px-4 py-3.5">Moderate</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-medium">Best fit</td>
                  <td className="border-x-2 border-accent/50 bg-accent/10 px-4 py-3.5 font-semibold">
                    <span className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-accent" aria-hidden />
                      <span>Francophone & European-hour operations</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5">Large-scale English operations</td>
                  <td className="px-4 py-3.5">Large-scale English operations</td>
                  <td className="px-4 py-3.5">Francophone nearshore</td>
                  <td className="px-4 py-3.5">Francophone nearshore</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-foreground">
            Our verdict: for French-speaking customer operations and back-office work aligned with European
            working hours, Madagascar offers the strongest combination of language, time zone and cost. For
            very large English-only operations, India and the Philippines remain the references.
          </p>
        </section>

        <PhotoBanner k="antsirabe" caption="Antsirabe, Madagascar" />
      </div>

      <CTASection />
    </>
  );
}
