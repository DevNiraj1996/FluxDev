import { MessagingPanel } from "@/components/recruiter/MessagingPanel";

export default function MessagesPage() {
  return (
    <section>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
        Messaging
      </p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900">Candidate Conversations</h2>
      <p className="mt-2 text-sm text-slate-600">
        Start and manage conversations with developers in one place.
      </p>

      <div className="mt-6">
        <MessagingPanel />
      </div>
    </section>
  );
}
