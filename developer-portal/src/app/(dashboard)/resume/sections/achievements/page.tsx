import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumeSectionEditor } from "@/components/resume/ResumeSectionEditor";
import { Card, CardBody } from "@/components/shared/UI";

export default function AchievementsResumeSectionPage() {
  return (
    <SectionCard
      eyebrow="Resume section"
      title="Achievements"
      description="Capture awards, certifications, and standout wins that differentiate your profile from other candidates."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <ResumeSectionEditor
          sectionKey="achievements"
          label="Achievements"
          placeholder="Awards, certifications, open-source milestones, and personal highlights."
        />
        <Card variant="muted" className="h-fit">
          <CardBody className="space-y-3 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Examples</h3>
            <ul className="space-y-2 text-sm text-[var(--gray-600)]">
              <li>Certified cloud or frontend specialization.</li>
              <li>Open-source contributions or community recognition.</li>
              <li>Competition wins, speaking engagements, or team awards.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
