import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { Card, CardBody } from "@/components/shared/UI";

export default function ResumePreviewPage() {
  return (
    <SectionCard
      eyebrow="Preview"
      title="Review your resume before publishing"
      description="Check the selected theme, verify your public link, and inspect the assembled resume layout before sharing it with recruiters."
    >
      <div className="grid gap-6 xl:grid-cols-[1fr_260px]">
        <ResumePreview />

        <Card variant="muted" className="h-fit">
          <CardBody className="space-y-4 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Preview checklist</h3>
            <ul className="space-y-3 text-sm text-[var(--gray-600)]">
              <li>Confirm your name and contact details are correct.</li>
              <li>Check education and experience order.</li>
              <li>Test the public profile link after publishing.</li>
              <li>Save the selected theme before exiting.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
