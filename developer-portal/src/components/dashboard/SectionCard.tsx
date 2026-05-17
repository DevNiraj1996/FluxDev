import Link from "next/link";
import { Button } from "@/components/shared/Button";

type SectionCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  href?: string;
  cta?: string;
  children?: React.ReactNode;
};

export function SectionCard({
  eyebrow,
  title,
  description,
  href,
  cta,
  children,
}: SectionCardProps) {
  return (
    <section className="rounded-xl bg-white border border-[var(--line)] p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
        {eyebrow}
      </p>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="font-serif text-3xl font-bold text-[var(--gray-900)]">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--gray-600)]">{description}</p>
        </div>
        {href && cta ? (
          <Link href={href}>
            <Button variant="secondary" size="sm" className="whitespace-nowrap">
              {cta}
            </Button>
          </Link>
        ) : null}
      </div>
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  );
}
