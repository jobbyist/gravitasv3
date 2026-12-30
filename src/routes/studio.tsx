import { Link, createFileRoute } from "@tanstack/react-router";

import { Logo } from "@/components/brand/logo";
import { ArrowRightIcon } from "@/components/landing/icons";
import { PageHero, PageShell, Section, buttonStyles } from "@/components/site/page-shell";
import { StatusBadge } from "@/components/ui/status-badge";
import { studioIp, studioVisuals } from "@/lib/architecture";
import { brandAssets } from "@/lib/brand-assets";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { brand } from "@/lib/site";

export const Route = createFileRoute("/studio")({
  head: () =>
    pageHead({
      title: "Studio",
      description:
        "Gravitas Studio is our AI content, media and visual production engine: Broke Park, MindFlo and Flotjie’s Collection, plus high-fidelity visuals and marketing assets.",
      path: "/studio",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Studio", path: "/studio" },
        ]),
      ],
    }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Gravitas Studio"
        title="Big ideas. Unreasonable execution."
        lede="Studio is our AI content, media and visual production engine. We make original series, books, narration and campaign-grade visuals. Build what comes next. Now."
        mark={<Logo className="text-sm" />}
      >
        <Link to="/contact" className={buttonStyles.primary}>
          Start a Project
          <ArrowRightIcon />
        </Link>
        <Link to="/origin" className={buttonStyles.secondary}>
          Client Digital Systems
        </Link>
      </PageHero>

      <Section eyebrow="Core IP" title="The engines Studio produces.">
        <div className="grid gap-4 md:grid-cols-2">
          {studioIp.map((item) => (
            <article key={item.slug} className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="meta-label">{item.kicker}</span>
                <StatusBadge status={item.status} />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{item.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-sm text-foreground underline-offset-4 hover:underline"
                >
                  Before I Knew My Name, Volume 1 ↗
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Visuals" title="High-fidelity production, under Studio.">
        <article className="rounded-lg border border-border bg-card p-6 md:p-8">
          <span className="text-accent-gradient font-display text-sm font-bold">
            {studioVisuals.number}
          </span>
          <h3 className="mt-3 font-display text-xl font-semibold">{studioVisuals.title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {studioVisuals.desc}
          </p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {studioVisuals.points.map((point) => (
              <li
                key={point}
                className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
              >
                {point}
              </li>
            ))}
          </ul>
        </article>
      </Section>

      <Section eyebrow="How the work splits" title="Media lives here. Systems live on Origin.">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Workflow tools, websites, dashboards, marketing engines, AI receptionists and
              editorial systems now sit under{" "}
              <Link to="/origin" className="text-foreground underline">
                Origin & Client Digital Systems
              </Link>
              . Studio stays focused on content, media and visuals.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{brand.tagline}</p>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-6">
            <img
              src={brandAssets.logoLight}
              alt="Gravitas"
              width={280}
              height={48}
              className="h-10 w-auto"
            />
            <p className="text-xs text-muted-foreground">
              Same Gravitas lockup used in the navbar, footer and explainer video pipeline.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/contact" className={buttonStyles.primary}>
            Start a Project
            <ArrowRightIcon />
          </Link>
          <Link to="/portfolio" className={buttonStyles.secondary}>
            View the portfolio
          </Link>
        </div>
      </Section>
    </PageShell>
  );
}
