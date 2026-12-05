import type { ReactNode } from "react";
import { ArrowUp, List } from "lucide-react";
import { PublicLayout } from "@/components/app/PublicLayout";

export type LegalSection = { id: string; title: string; body: ReactNode };

/**
 * Shared layout for Privacy and Terms: plain-language summary, a table of contents
 * (sticky on wide screens, collapsible on phones), numbered sections with anchors.
 */
export function LegalDocument({
  eyebrow,
  title,
  updated,
  effective,
  intro,
  summary,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  effective: string;
  intro: ReactNode;
  summary: Array<{ label: string; text: ReactNode }>;
  sections: LegalSection[];
}) {
  const toc = (
    <ol className="space-y-1 text-sm">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="flex gap-2 rounded-lg px-2 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <span className="w-5 shrink-0 tabular-nums text-muted-foreground/70">{i + 1}.</span>
            <span>{s.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <PublicLayout wide>
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Last updated {updated} · Effective {effective}
          </p>
          <div className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-foreground/90">
            {intro}
          </div>
        </header>

        <section
          aria-label="At a glance"
          className="surface-card mt-8 max-w-3xl p-5 sm:p-6 print:border print:shadow-none"
        >
          <h2 className="font-display text-base font-semibold">At a glance</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {summary.map((item) => (
              <div key={item.label}>
                <dt className="text-sm font-semibold">{item.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">
            This summary helps you find your way. The full text below is what applies.
          </p>
        </section>

        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
          <nav aria-label="Contents" className="print:hidden">
            <details className="surface-card p-3 lg:hidden">
              <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
                <List className="size-4" /> Contents
              </summary>
              <div className="mt-2">{toc}</div>
            </details>
            <div className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto lg:block">
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Contents
              </p>
              {toc}
            </div>
          </nav>

          <article className="min-w-0 max-w-3xl">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-24 border-t border-border py-8 first:border-t-0 first:pt-0"
              >
                <h2 className="font-display text-xl font-semibold tracking-tight">
                  <a href={`#${s.id}`} className="group inline-flex gap-2">
                    <span className="tabular-nums text-muted-foreground">{i + 1}.</span>
                    <span>{s.title}</span>
                  </a>
                </h2>
                <div className="legal-body mt-4 space-y-4 text-[0.95rem] leading-relaxed text-foreground/90">
                  {s.body}
                </div>
              </section>
            ))}
            <a
              href="#main"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground print:hidden"
            >
              <ArrowUp className="size-4" /> Back to top
            </a>
          </article>
        </div>
      </div>
    </PublicLayout>
  );
}

/* Small building blocks so both documents read the same way. */

export function Sub({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 font-display text-base font-semibold text-foreground">{children}</h3>;
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-muted-foreground">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className="font-medium text-primary underline underline-offset-2 hover:opacity-80"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm">
      {children}
    </div>
  );
}

export function DataTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-secondary/60">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-3 py-2.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, i) => (
            <tr key={i} className="align-top">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2.5 text-muted-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
