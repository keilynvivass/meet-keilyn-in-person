import { describe, it, expect, beforeEach } from "vitest";
import { quoteSchema, discoverySchema } from "@/components/portfolio/InquiryForms";
import { canTrack, readChoice, saveChoices } from "@/lib/consent";
import { sitemapXML } from "@/lib/sitemap";
const quote = { name: "Audit", email: "audit@example.com", service: "Outro", description: "A project" };
const discovery = { name: "Audit", email: "audit@example.com", business: "Business", challenge: "Challenge", goals: "Goals" };
describe("Public enquiry validation", () => {
  it("requires real required values and an email in both forms", () => {
    expect(quoteSchema.safeParse({ ...quote, name: " " }).success).toBe(false);
    expect(discoverySchema.safeParse({ ...discovery, email: "invalid" }).success).toBe(false);
    expect(quoteSchema.safeParse(quote).success).toBe(true);
    expect(discoverySchema.safeParse(discovery).success).toBe(true);
  });
  it("rejects overlong enquiries and keeps optional fields optional", () => {
    expect(quoteSchema.safeParse({ ...quote, description: "x".repeat(3001) }).success).toBe(false);
    expect(discoverySchema.safeParse({ ...discovery, goals: "x".repeat(2001) }).success).toBe(false);
    expect(quoteSchema.parse({ ...quote, whatsapp: "" }).whatsapp).toBeNull();
  });
});
describe("Privacy choice", () => {
  beforeEach(() => { localStorage.clear(); (window as unknown as { consentAskEverywhere: boolean }).consentAskEverywhere = true; Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: false }); });
  it("withholds optional measurement before a choice and after rejection", async () => {
    expect(await canTrack("analytics")).toBe(false);
    saveChoices({ analytics: "denied" });
    expect(await canTrack("analytics")).toBe(false);
  });
  it("allows acceptance but always honours browser privacy control", async () => {
    saveChoices({ analytics: "granted" }); expect(await canTrack("analytics")).toBe(true);
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    expect(readChoice("analytics")).toBe("denied"); expect(await canTrack("analytics")).toBe(false);
  });
});
describe("Sitemap", () => {
  it("uses the public origin and omits unsupported lastmod dates", () => {
    const xml = sitemapXML("https://hellokeilyn.com", [{ path: "/portfolio" }, { path: "/portfolio" }]);
    expect(xml).toContain("https://hellokeilyn.com/portfolio"); expect(xml).not.toContain("lastmod"); expect(xml.match(/<loc>/g)).toHaveLength(1);
  });
});
