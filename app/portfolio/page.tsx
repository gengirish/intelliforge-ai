import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/seo";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { inDevelopmentProjects, portfolioProjects } from "@/lib/portfolio";
import { BookCallLink } from "@/components/book-call-link";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "AI products built and shipped by IntelliForge AI — market research agents, compliance tooling, hiring, learning and commerce apps you can open and use today, plus the products we're building next.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    ...baseOpenGraph,
    title: "Portfolio | IntelliForge AI",
    description:
      "Live AI products built by IntelliForge AI, plus the ones in development, each clearly labelled.",
    url: "https://www.intelliforge.tech/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          label="Portfolio"
          title="Built by Us, Powered by AI"
          description={`${portfolioProjects.length} live products you can sign up for and use today, plus ${inDevelopmentProjects.length} in development, each marked Waitlist, Beta or Pilot. Filter the live products by the framework level each one sits at.`}
        />

        <PortfolioGrid projects={portfolioProjects} initialExpanded />

        {inDevelopmentProjects.length > 0 && (
          <div className="mt-20">
            <SectionHeading
              label="In development"
              title="What We're Building Next"
              description="Open to look around, but not finished products yet. The badge says where each one stands: Waitlist (not open yet), Beta (open, still changing) or Pilot (running with one customer)."
            />
            <PortfolioGrid
              projects={inDevelopmentProjects}
              initialExpanded
              filters={false}
            />
          </div>
        )}

        <AnimateOnScroll className="mt-16">
          <div className="glass-card mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl p-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forge">
                MVP Labs
              </p>
              <p className="mt-1 text-sm text-muted">
                Got a product idea? We&apos;re building 25 MVPs in 25 weeks, free.
                Submit yours and we&apos;ll pick one to build each week.
              </p>
            </div>
            <a
              href="https://mvplabs.intelliforge.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-indigo/40 px-5 py-2 text-sm font-semibold text-indigo transition-all hover:border-indigo hover:bg-indigo/10"
            >
              Submit an idea
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll className="mt-16 text-center">
          <div className="glass-card mx-auto max-w-2xl rounded-2xl p-8">
            <h2 className="font-display text-2xl font-bold text-heading">
              Want something like this for your business?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
              Book a free strategy call and we&apos;ll map which level of the
              framework your first build should start at.
            </p>
            <BookCallLink
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo to-violet px-6 py-3 text-sm font-semibold text-on-accent transition-all hover:shadow-lg hover:shadow-indigo/25"
            >
              Book Free AI Strategy Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BookCallLink>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
