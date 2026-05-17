import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumeSectionEditor } from "@/components/resume/ResumeSectionEditor";
import { Card, CardBody } from "@/components/shared/UI";

export default function EducationResumeSectionPage() {
  return (
    <SectionCard
      eyebrow="Resume section"
      title="Education"
      description="Add institutions, degrees, dates, and supporting details in a format recruiters can scan quickly."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <ResumeSectionEditor
          sectionKey="education"
          label="Education history"
          placeholder="Institution, degree, dates, and notable coursework or accomplishments."
        />
        <Card variant="muted" className="h-fit">
          <CardBody className="space-y-3 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">What to include</h3>
            <ul className="space-y-2 text-sm text-[var(--gray-600)]">
              <li>School or university name.</li>
              <li>Degree or certificate title.</li>
              <li>Start and end dates.</li>
              <li>Honors, GPA, or relevant coursework if it helps your profile.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
