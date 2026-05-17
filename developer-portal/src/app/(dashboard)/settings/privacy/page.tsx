import { SectionCard } from "@/components/dashboard/SectionCard";
import { Button } from "@/components/shared/Button";
import { Card, CardBody } from "@/components/shared/UI";

export default function PrivacySettingsPage() {
  const privacyOptions = [
    {
      id: "public-profile",
      label: "Public profile visibility",
      description: "Allow recruiters with your public link to view your profile.",
      enabled: true,
    },
    {
      id: "resume-download",
      label: "Resume download",
      description: "Allow recruiters to download your resume PDF from your public profile.",
      enabled: true,
    },
    {
      id: "show-email",
      label: "Show email on profile",
      description: "Display your email address on your public profile contact section.",
      enabled: false,
    },
    {
      id: "analytics-sharing",
      label: "Anonymous analytics sharing",
      description: "Share anonymous usage data to improve profile recommendations.",
      enabled: true,
    },
  ];

  return (
    <SectionCard
      eyebrow="Settings"
      title="Privacy and sharing controls"
      description="Control what recruiters can see and how your profile content can be accessed or shared."
    >
      <div className="space-y-4">
        <Card>
          <CardBody className="space-y-4 p-6">
            {privacyOptions.map((option) => (
              <div
                key={option.id}
                className="flex items-start justify-between gap-4 rounded-lg border border-[var(--line-subtle)] bg-[var(--surface-muted)] p-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--gray-900)]">{option.label}</p>
                  <p className="mt-1 text-sm text-[var(--gray-600)]">{option.description}</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" defaultChecked={option.enabled} className="peer sr-only" />
                  <span className="h-6 w-11 rounded-full bg-[var(--gray-300)] transition peer-checked:bg-[var(--primary)]" />
                  <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition peer-checked:translate-x-5" />
                </label>
              </div>
            ))}

            <div className="flex justify-end gap-2 border-t border-[var(--line-subtle)] pt-4">
              <Button variant="ghost">Reset defaults</Button>
              <Button>Save privacy settings</Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
