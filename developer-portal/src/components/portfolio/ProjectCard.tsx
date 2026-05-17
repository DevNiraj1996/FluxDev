import Link from "next/link";
import type { PortfolioProject } from "@/types/portfolio";

type ProjectCardProps = {
  project: PortfolioProject;
  onDelete?: (projectId: string) => void;
};

export function ProjectCard({ project, onDelete }: ProjectCardProps) {
  return (
    <article className="rounded-xl border border-[var(--line)] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            {project.status}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-[var(--gray-900)]">
            {project.title}
          </h3>
        </div>
        <Link
          href={`/portfolio/${project.id}`}
          className="rounded-md border border-[var(--line)] px-3 py-1 text-xs font-semibold text-[var(--gray-700)] transition hover:bg-[var(--surface-alt)]"
        >
          Edit
        </Link>
      </div>
      <p className="mt-4 text-sm leading-6 text-[var(--gray-600)]">{project.description}</p>
      <div className="mt-5 flex flex-col gap-2 text-sm">
        <Link href={project.githubUrl} target="_blank" rel="noreferrer" className="font-semibold text-[var(--primary)] hover:text-[var(--primary-light)]">
          GitHub repository
        </Link>
        <Link href={project.liveUrl} target="_blank" rel="noreferrer" className="font-semibold text-[var(--primary)] hover:text-[var(--primary-light)]">
          Live deployment
        </Link>
      </div>
      {onDelete ? (
        <button
          onClick={() => onDelete(project.id)}
          className="mt-4 rounded-md border border-red-200 px-3 py-1 text-xs font-semibold text-red-700 transition hover:bg-red-50"
        >
          Delete
        </button>
      ) : null}
    </article>
  );
}
