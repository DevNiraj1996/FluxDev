import { SectionCard } from "@/components/dashboard/SectionCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/shared/Button";
import { Card, CardBody } from "@/components/shared/UI";

export default function ProfileSettingsPage() {
  return (
    <SectionCard
      eyebrow="Settings"
      title="Profile settings"
      description="Manage your public metadata, contact details, and summary so recruiters quickly understand your strengths."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardBody className="space-y-5 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="profile-name">Full Name</Label>
                <Input id="profile-name" defaultValue="Niraj Patel" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-title">Professional Title</Label>
                <Input id="profile-title" defaultValue="Senior Frontend Engineer" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="profile-email">Email</Label>
                <Input id="profile-email" type="email" defaultValue="niraj@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile-location">Location</Label>
                <Input id="profile-location" defaultValue="Bengaluru, India" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="profile-summary">Professional Summary</Label>
              <textarea
                id="profile-summary"
                className="min-h-32 w-full rounded-md border border-[var(--line)] bg-white px-3 py-2 text-sm text-[var(--foreground)] shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:border-[var(--primary)]"
                defaultValue="Product-focused engineer with 7+ years building performant, accessible web platforms across enterprise and startup teams."
              />
              <p className="text-xs text-[var(--gray-500)]">
                This summary appears at the top of your public profile.
              </p>
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-[var(--line-subtle)] pt-4">
              <Button variant="ghost">Cancel</Button>
              <Button variant="secondary">Preview profile</Button>
              <Button>Save changes</Button>
            </div>
          </CardBody>
        </Card>

        <Card variant="muted">
          <CardBody className="space-y-4 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Profile completion</h3>
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-[var(--gray-600)]">Progress</span>
                <span className="font-semibold text-[var(--gray-900)]">85%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--gray-200)]">
                <div className="h-full w-[85%] rounded-full bg-[var(--primary)]" />
              </div>
            </div>
            <ul className="space-y-2 text-sm text-[var(--gray-700)]">
              <li className="rounded-md bg-white p-2">Add a profile photo</li>
              <li className="rounded-md bg-white p-2">Attach your GitHub profile</li>
              <li className="rounded-md bg-white p-2">Add 2 more featured projects</li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
