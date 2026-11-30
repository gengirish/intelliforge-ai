import type { ReactNode } from "react";
import { SectionHeading } from "@/components/section-heading";

/**
 * Shared shell for /privacy and /terms.
 *
 * `lastUpdated` is shown as DD/MM/YYYY (Indian convention) and must be bumped
 * by hand whenever the wording changes.
 */
export function LegalPage({
  label,
  title,
  lastUpdated,
  children,
}: {
  label: string;
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <div className="pt-8 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading as="h1" label={label} title={title} className="mb-4" />
        <p className="mb-10 text-center text-sm text-subtle">
          Last updated: {lastUpdated}
        </p>
        <div className="space-y-10 text-muted [&_a]:text-cyan [&_a:hover]:underline [&_li]:mt-2 [&_strong]:text-heading [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4 leading-relaxed">
      <h2 className="text-xl font-bold text-heading">{title}</h2>
      {children}
    </section>
  );
}

/**
 * A fact the owner has not confirmed yet. Renders a loud highlighted marker
 * that starts with "[CONFIRM:" so scripts/whatsapp-alignment/verify.sh can
 * refuse to pass while any remain. Replace each one with plain text once the
 * fact is confirmed; never ship one to production.
 */
export function Confirm({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-amber-300/40 px-1 font-medium text-heading">
      [CONFIRM: {children}]
    </mark>
  );
}
