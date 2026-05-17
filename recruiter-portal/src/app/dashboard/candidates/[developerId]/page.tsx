import Link from "next/link";

type PageProps = {
  params: Promise<{
    developerId: string;
  }>;
};

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ developerId: "demo-developer" }];
}

export default async function CandidateProfilePage({ params }: PageProps) {
  const { developerId } = await params;

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
          Candidate Profile
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Developer profile overview</h1>
        <p className="mt-2 text-sm text-slate-600">
          This GitHub Pages build exports the recruiter portal shell. The live developer detail
          experience depends on the API backend, so this route stays as a static placeholder.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Demo developer id
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-900">{developerId}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/dashboard/candidates"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            Back to search
          </Link>
        </div>
      </div>
    </section>
  );
}