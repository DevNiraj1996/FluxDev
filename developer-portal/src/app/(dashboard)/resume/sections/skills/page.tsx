import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumeSectionEditor } from "@/components/resume/ResumeSectionEditor";
import { Card, CardBody } from "@/components/shared/UI";

export default function SkillsResumeSectionPage() {
  return (
    <SectionCard
      eyebrow="Resume section"
      title="Skills"
      description="Group and prioritize skills that recruiters can filter against later in search and matching workflows."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <ResumeSectionEditor
          sectionKey="skills"
          label="Skills"
          placeholder="Languages, frameworks, tools, and proficiency highlights."
        />
        <Card variant="muted" className="h-fit">
          <CardBody className="space-y-3 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Skill grouping ideas</h3>
            <ul className="space-y-2 text-sm text-[var(--gray-600)]">
              <li>Languages: JavaScript, TypeScript, Python.</li>
              <li>Frontend: React, Next.js, Tailwind CSS.</li>
              <li>Tools: Git, Docker, Postman, Figma.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
