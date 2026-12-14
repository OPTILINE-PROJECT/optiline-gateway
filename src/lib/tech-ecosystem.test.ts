import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contactCenterReferences, countryNames, crmErpReferences, telecomOperators } from "./tech-ecosystem";

const all = [...telecomOperators, ...crmErpReferences, ...contactCenterReferences];

describe("technology ecosystem register", () => {
  it("lists 50 references in each of the three banners", () => {
    expect(telecomOperators).toHaveLength(50);
    expect(crmErpReferences).toHaveLength(50);
    expect(contactCenterReferences).toHaveLength(50);
  });

  it("puts HeroesOne.io first and featured in CRM/ERP and contact-center banners", () => {
    for (const list of [crmErpReferences, contactCenterReferences]) {
      expect(list[0]?.name).toBe("HeroesOne.io");
      expect(list[0]?.featured).toBe(true);
      expect(list[0]?.website).toBe("https://heroesone.io");
    }
  });

  it("marks only confirmed partnerships as official partner", () => {
    const official = new Set(all.filter((b) => b.status === "official-partner").map((b) => b.name));
    expect([...official].sort()).toEqual(["Aircall", "CloudTalk", "Orange Business", "Ringover"]);
  });

  it("gives every reference a logo file served by the site itself, a known country and an https link", () => {
    for (const b of all) {
      expect(existsSync(`public${b.logo}`), `${b.name} logo file`).toBe(true);
      expect(countryNames[b.country], b.name).toBeTruthy();
      expect(b.website, b.name).toMatch(/^https:\/\//);
    }
  });
});
