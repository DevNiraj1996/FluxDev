import { SectionCard } from "@/components/dashboard/SectionCard";
import { Card, CardBody } from "@/components/shared/UI";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/shared/Button";

export default function SecuritySettingsPage() {
  const sessions = [
    { device: "MacBook Pro - Chrome", location: "Bengaluru, India", lastSeen: "Active now" },
    { device: "iPhone 15 - Safari", location: "Bengaluru, India", lastSeen: "2 hours ago" },
    { device: "Windows - Edge", location: "Remote", lastSeen: "3 days ago" },
  ];

  return (
    <SectionCard
      eyebrow="Settings"
      title="Security settings"
      description="Strengthen account protection with password updates, active session controls, and two-factor setup."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardBody className="space-y-4 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Change password</h3>
            <div className="space-y-2">
              <Label htmlFor="current-password">Current password</Label>
              <Input id="current-password" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">New password</Label>
              <Input id="new-password" type="password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-new-password">Confirm new password</Label>
              <Input id="confirm-new-password" type="password" />
            </div>
            <div className="flex justify-end">
              <Button>Update password</Button>
            </div>
          </CardBody>
        </Card>

        <Card variant="muted">
          <CardBody className="space-y-4 p-6">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">Two-factor authentication</h3>
            <p className="text-sm text-[var(--gray-600)]">
              Add an extra verification step to protect your account from unauthorized access.
            </p>
            <Button variant="secondary">Enable 2FA</Button>
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardBody className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[var(--gray-900)]">Active sessions</h3>
              <Button variant="danger" size="sm">Sign out all devices</Button>
            </div>
            <div className="space-y-3">
              {sessions.map((session) => (
                <div
                  key={session.device}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--line-subtle)] bg-[var(--surface-muted)] p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[var(--gray-900)]">{session.device}</p>
                    <p className="text-xs text-[var(--gray-600)]">{session.location}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[var(--gray-500)]">{session.lastSeen}</span>
                    <Button variant="ghost" size="sm">Revoke</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </SectionCard>
  );
}
