import { DeveloperSearchPanel } from "@/components/recruiter/DeveloperSearchPanel";

export default function CandidatesPage() {
  return (
    <section>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
        Candidates
      </p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900">Developer Candidate Search</h2>
      <p className="mt-2 text-sm text-slate-600">
        Search and filter developers using recruiter-protected APIs.
      </p>

      <div className="mt-6">
        <DeveloperSearchPanel />
      </div>
    </section>
  );
}
