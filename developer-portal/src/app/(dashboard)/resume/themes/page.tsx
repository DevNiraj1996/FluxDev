import { SectionCard } from "@/components/dashboard/SectionCard";
import { ResumeThemeSelector } from "@/components/resume/ResumeThemeSelector";
import { Card, CardBody } from "@/components/shared/UI";

export default function ResumeThemesPage() {
  return (
    <SectionCard
      eyebrow="Themes"
      title="Select your resume theme"
      description="Choose the visual style used by your resume preview and public profile rendering."
    >
      <div className="space-y-6">
        <Card variant="muted">
          <CardBody className="p-6 text-sm text-[var(--gray-600)]">
            The selected theme affects how your public profile and preview pages render for recruiters.
          </CardBody>
        </Card>
        <ResumeThemeSelector />
      </div>
    </SectionCard>
  );
}
