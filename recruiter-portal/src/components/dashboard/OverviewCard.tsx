import Link from "next/link";

type OverviewCardProps = {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
};

export function OverviewCard({ title, description, href, ctaLabel }: OverviewCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center text-sm font-semibold text-[var(--accent-strong)] hover:text-[var(--accent)]"
      >
        {ctaLabel}
      </Link>
    </article>
  );
}
