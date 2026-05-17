import Link from "next/link";
import { SectionCard } from "@/components/dashboard/SectionCard";
import { Card, CardBody } from "@/components/shared/UI";

const sections = [
  { href: "/resume/builder", label: "Resume Builder (Step Wizard)" },
  { href: "/resume/sections/personal", label: "Personal" },
  { href: "/resume/sections/education", label: "Education" },
  { href: "/resume/sections/experience", label: "Experience" },
  { href: "/resume/sections/skills", label: "Skills" },
  { href: "/resume/sections/achievements", label: "Achievements" },
  { href: "/resume/themes", label: "Themes" },
  { href: "/resume/preview", label: "Preview" },
];

export default function ResumePage() {
  return (
    <SectionCard
      eyebrow="Resume"
      title="Compose a structured resume across focused sections"
      description="Use dedicated routes for each step so your resume content stays organized, editable, and easy to publish."
    >
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="group rounded-xl border border-[var(--line)] bg-white px-5 py-4 text-sm font-semibold text-[var(--gray-900)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-3">
              <span>{section.label}</span>
              <span className="text-[var(--primary)] transition group-hover:translate-x-0.5">→</span>
            </div>
          </Link>
        ))}
      </div>

      <Card variant="muted" className="mt-6">
        <CardBody className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "1. Draft", description: "Fill each section with structured content." },
              { title: "2. Review", description: "Choose a theme and preview the final layout." },
              { title: "3. Publish", description: "Share your public profile link with recruiters." },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-[var(--line-subtle)] bg-white p-4">
                <p className="text-sm font-semibold text-[var(--gray-900)]">{item.title}</p>
                <p className="mt-1 text-sm text-[var(--gray-600)]">{item.description}</p>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </SectionCard>
  );
}
