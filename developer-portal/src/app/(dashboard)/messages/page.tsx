import { DeveloperInbox } from "@/components/messaging/DeveloperInbox";
import { SectionCard } from "@/components/dashboard/SectionCard";

export default function MessagesPage() {
  return (
    <SectionCard
      eyebrow="Messaging"
      title="Manage recruiter conversations in real time"
      description="Track active threads, respond quickly, and keep your communication history centralized in one inbox."
    >
      <DeveloperInbox />
    </SectionCard>
  );
}