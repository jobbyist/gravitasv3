import { Link, createFileRoute } from "@tanstack/react-router";

import { Logo } from "@/components/brand/logo";
import { ArrowRightIcon } from "@/components/landing/icons";
import { PageHero, PageShell, Section, buttonStyles } from "@/components/site/page-shell";
import { StatusBadge } from "@/components/ui/status-badge";
import { clientDigitalSystems, originCodingTool } from "@/lib/architecture";
import { brandAssets } from "@/lib/brand-assets";
import { portfolio } from "@/lib/portfolio";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { brand } from "@/lib/site";

export const Route = createFileRoute("/origin")({
  head: () =>
    pageHead({
      title: "Origin",
      description:
        "ORIGIN is Gravitas’s upcoming arena.ai-style AI coding tool, and the umbrella for our AI-powered products and Client Digital Systems. Coming January 2027.",
      path: "/origin",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Origin", path: "/origin" },
        ]),
      ],
    }),
  component: OriginPage,
});

function OriginPage() {
  const products = portfolio.filter((p) => p.ownership === "venture").slice(0, 3);

  return (
    <PageShell>
      <PageHero
        eyebrow="Origin"
        status="coming-soon"
        title="ORIGIN"
        lede={originCodingTool.summary}
        mark={<Logo className="text-sm" />}
      >
        <Link to="/dispatch" className={buttonStyles.primary}>
          Follow on Dispatch
          <ArrowRightIcon />
        </Link>
        <Link to="/studio" className={buttonStyles.secondary}>
          Gravitas Studio
        </Link>
      </PageHero>

      <Section eyebrow="AI coding tool" title="Prompt, compare, ship.">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <article className="rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status="coming-soon" label={originCodingTool.launch} />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Origin is being built as an arena.ai-style coding environment: one place to brief
              frontier models, generate working software, and iterate until the product is real. It
              packages how Gravitas already ships with a small team.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{brand.invitation}</p>
          </article>
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-6">
            <img src={brandAssets.emblem} alt="" width={80} height={80} className="size-16" />
            <p className="text-xs text-muted-foreground">
              Origin uses the same Gravitas emblem as the rest of the site and the explainer video.
            </p>
          </div>
        </div>
      </Section>

      <Section eyebrow="AI-powered products" title="Ventures Origin sits above.">
        <div className="grid gap-4 md:grid-cols-3">
          {products.map((p) => (
            <article key={p.slug} className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="meta-label">{p.category}</span>
                {p.status ? <StatusBadge status={p.status} /> : null}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Full venture and client list:{" "}
          <Link to="/portfolio" className="text-foreground underline">
            Portfolio
          </Link>
          .
        </p>
      </Section>

      <Section
        id="client-digital-systems"
        eyebrow="Origin & Client Digital Systems"
        title="The systems we design, build and run."
      >
        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Origin holds the coding tool, our AI-powered products, and the Client Digital Systems we
          design, build and run for businesses. Studio stays focused on media, content and visuals.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {clientDigitalSystems.map((s) => (
            <article key={s.title} className="rounded-lg border border-border bg-card p-6">
              <span className="text-accent-gradient font-display text-sm font-bold">
                {s.number}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/contact" className={buttonStyles.primary}>
            Start a Project
            <ArrowRightIcon />
          </Link>
          <Link to="/contact" className={buttonStyles.secondary}>
            Book a Consultation
          </Link>
        </div>
      </Section>
    </PageShell>
  );
}
