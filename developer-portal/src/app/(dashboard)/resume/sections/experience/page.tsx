import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumeSectionEditor } from "@/components/resume/ResumeSectionEditor";
import { Card, CardBody } from "@/components/shared/UI";

export default function ExperienceResumeSectionPage() {
  return (
    <SectionCard
      eyebrow="Resume section"
      title="Experience"
      description="Document role history, impact, and the technologies you used so recruiters can understand your work quickly."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <ResumeSectionEditor
          sectionKey="experience"
          label="Work experience"
          placeholder="Role, company, dates, responsibilities, and measurable impact."
        />
        <Card variant="muted" className="h-fit">
          <CardBody className="space-y-3 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Strong experience bullets</h3>
            <ul className="space-y-2 text-sm text-[var(--gray-600)]">
              <li>Start with the outcome, not the task.</li>
              <li>Include scope, scale, or performance impact where possible.</li>
              <li>List technologies in the description if they matter to the role.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
