import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumeBuilderWizard } from "@/components/resume/ResumeBuilderWizard";
import { Card, CardBody } from "@/components/shared/UI";

export default function ResumeBuilderPage() {
  return (
    <SectionCard
      eyebrow="Resume Builder"
      title="Build your resume in guided steps"
      description="Complete personal information, education, and work experience. Save drafts at any step and publish when ready."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <ResumeBuilderWizard />

        <Card variant="muted" className="h-fit">
          <CardBody className="space-y-4 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Builder tips</h3>
            <ul className="space-y-3 text-sm text-[var(--gray-600)]">
              <li>Keep titles specific and outcome-focused.</li>
              <li>Use dates consistently for education and experience.</li>
              <li>List 3 to 5 technologies per role for scanability.</li>
              <li>Save drafts often before publishing your resume.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
