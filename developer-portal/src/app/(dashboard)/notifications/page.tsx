import { SectionCard } from "@/components/dashboard/SectionCard";
import { Card, CardBody } from "@/components/shared/UI";
import { Button } from "@/components/shared/Button";

export default function NotificationsPage() {
  const notifications = [
    {
      id: "n-1",
      title: "New recruiter message",
      detail: "Alex Kim sent a message about your frontend engineer profile.",
      time: "2 min ago",
      unread: true,
      kind: "message",
    },
    {
      id: "n-2",
      title: "Profile viewed 18 times today",
      detail: "Your profile visibility increased compared to yesterday.",
      time: "1 hour ago",
      unread: true,
      kind: "analytics",
    },
    {
      id: "n-3",
      title: "Resume download",
      detail: "A recruiter downloaded your latest resume theme.",
      time: "Yesterday",
      unread: false,
      kind: "resume",
    },
    {
      id: "n-4",
      title: "Security reminder",
      detail: "Consider enabling two-factor authentication for stronger account security.",
      time: "2 days ago",
      unread: false,
      kind: "security",
    },
  ];

  return (
    <SectionCard
      eyebrow="Notifications"
      title="Stay on top of recruiter activity"
      description="Review unread alerts, profile milestones, and account updates in one streamlined notification center."
    >
      <div className="space-y-4">
        <Card variant="muted">
          <CardBody className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm font-semibold text-[var(--gray-900)]">2 unread notifications</p>
              <p className="text-xs text-[var(--gray-600)]">Keep inbox response time under 24 hours for best recruiter engagement.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">Mark all as read</Button>
              <Button variant="ghost" size="sm">Notification settings</Button>
            </div>
          </CardBody>
        </Card>

        <div className="space-y-3">
          {notifications.map((item) => (
            <article
              key={item.id}
              className={`rounded-lg border p-4 transition ${
                item.unread
                  ? "border-[var(--primary)] bg-[var(--primary-lightest)]/50"
                  : "border-[var(--line)] bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[var(--gray-900)]">{item.title}</p>
                  <p className="text-sm text-[var(--gray-600)]">{item.detail}</p>
                </div>
                <div className="text-right">
                  {item.unread ? (
                    <span className="mb-1 inline-flex rounded-full bg-[var(--primary)] px-2 py-1 text-[10px] font-semibold uppercase text-white">
                      New
                    </span>
                  ) : null}
                  <p className="text-xs text-[var(--gray-500)]">{item.time}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
