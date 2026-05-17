import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumeSectionEditor } from "@/components/resume/ResumeSectionEditor";
import { Card, CardBody } from "@/components/shared/UI";

export default function PersonalResumeSectionPage() {
  return (
    <SectionCard
      eyebrow="Resume section"
      title="Personal details"
      description="Name, location, contact details, and introduction live here so recruiters can quickly identify you."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <ResumeSectionEditor
          sectionKey="personal"
          label="Personal profile"
          placeholder="Full name, location, contact details, and a short professional summary."
        />
        <Card variant="muted" className="h-fit">
          <CardBody className="space-y-3 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Tips</h3>
            <ul className="space-y-2 text-sm text-[var(--gray-600)]">
              <li>Use the same name across your public profile and resume.</li>
              <li>Keep contact details current and recruiter-friendly.</li>
              <li>Write a concise summary that highlights your strongest value.</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
