import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { clientDigitalSystems, studioIp, studioVisuals } from "@/lib/architecture";
import { brandAssets, explainerVideoLogo } from "@/lib/brand-assets";
import { portfolio } from "@/lib/portfolio";
import { ecosystemNav, primaryNav } from "@/lib/site";

const root = path.resolve(__dirname, "../..");

describe("Studio / Origin architecture", () => {
  it("keeps Studio focused on media IP and visuals", () => {
    expect(studioIp.map((item) => item.name)).toEqual(["Broke Park", "MindFlo"]);
    expect(studioVisuals.title).toMatch(/High-Fidelity Visuals/);
    const studio = readFileSync(path.resolve(root, "src/routes/studio.tsx"), "utf8");
    expect(studio).not.toMatch(/Workflow Management Systems/);
    expect(studio).toMatch(/Broke Park/);
    expect(studio).toMatch(/Flotjie/);
  });

  it("moves former Studio services 01–06 onto Origin", () => {
    expect(clientDigitalSystems).toHaveLength(6);
    expect(clientDigitalSystems.map((s) => s.number)).toEqual(["01", "02", "03", "04", "05", "06"]);
    const origin = readFileSync(path.resolve(root, "src/routes/origin.tsx"), "utf8");
    const architecture = readFileSync(path.resolve(root, "src/lib/architecture.ts"), "utf8");
    expect(origin).toMatch(/Client Digital Systems/);
    expect(architecture).toMatch(/arena\.ai-style/);
    expect(origin).toContain("clientDigitalSystems");
    const hero = origin.slice(origin.indexOf("<PageHero"), origin.indexOf("</PageHero>"));
    expect(hero).not.toContain('status="coming-soon"');
    for (const service of clientDigitalSystems) {
      expect(architecture).toContain(service.title);
    }
  });

  it("lists Origin in primary navigation and keeps Studio IP in the portfolio", () => {
    expect(primaryNav.map((item) => item.to)).toContain("/origin");
    expect(primaryNav.map((item) => item.to)).toContain("/studio");
    expect(ecosystemNav.map((item) => item.to)).toEqual(["/community"]);
    expect(portfolio.some((p) => p.slug === "broke-park")).toBe(true);
    expect(portfolio.some((p) => p.slug === "mindflo")).toBe(true);
  });
});

describe("logo assets for the site and explainer pipeline", () => {
  it("reuses the existing public brand files", () => {
    for (const asset of Object.values(brandAssets)) {
      expect(existsSync(path.join(root, "public", asset))).toBe(true);
    }
    expect(explainerVideoLogo.lockup).toBe("/brand/gravitas-logo-light.svg");
    const emblem = readFileSync(path.join(root, "public", brandAssets.emblem), "utf8");
    expect(emblem).toContain("M84 19A46 46 0 1 0 37.3 94.2");
  });

  it("keeps navbar and footer on the React Logo lockup", () => {
    for (const file of ["nav.tsx", "footer.tsx"]) {
      const source = readFileSync(path.resolve(root, "src/components/landing", file), "utf8");
      expect(source).toMatch(/from "@\/components\/brand\/logo"/);
    }
  });
});
