"use client";

import { useEffect, useState } from "react";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ProjectForm } from "@/components/portfolio/ProjectForm";
import { Card, CardBody } from "@/components/shared/UI";
import type { PortfolioProject, PortfolioProjectInput } from "@/types/portfolio";
import { portfolioApi } from "@/services/api";

export function PortfolioManager() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProjects() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await portfolioApi.listProjects();
        setProjects(response.items);
      } catch (loadError) {
        const message =
          loadError instanceof Error
            ? loadError.message
            : "Failed to load portfolio projects.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    void loadProjects();
  }, []);

  async function handleCreateProject(input: PortfolioProjectInput) {
    const created = await portfolioApi.createProject(input);
    setProjects((current) => [created, ...current]);
  }

  async function handleDeleteProject(projectId: string) {
    try {
      await portfolioApi.deleteProject(projectId);
      setProjects((current) => current.filter((project) => project.id !== projectId));
    } catch (deleteError) {
      const message =
        deleteError instanceof Error
          ? deleteError.message
          : "Failed to delete portfolio project.";
      setError(message);
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[var(--line)] bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          Add project
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-[var(--gray-900)]">
          Create a portfolio entry
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--gray-600)]">
          Add impactful projects with clear outcomes, repository links, and production demos.
        </p>
        <div className="mt-6">
          <ProjectForm submitLabel="Add to portfolio" onSubmit={handleCreateProject} />
        </div>
      </section>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-[var(--danger)]">
          {error}
        </div>
      ) : null}

      {isLoading ? (
        <div className="rounded-lg border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--gray-600)]">
          Loading portfolio projects...
        </div>
      ) : null}

      {projects.length === 0 && !isLoading ? (
        <Card variant="muted">
          <CardBody className="p-8 text-center">
            <h3 className="text-lg font-semibold text-[var(--gray-900)]">No projects yet</h3>
            <p className="mt-2 text-sm text-[var(--gray-600)]">
              Your portfolio is empty. Add your first project above to start showcasing your work.
            </p>
          </CardBody>
        </Card>
      ) : null}

      <section className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onDelete={handleDeleteProject} />
        ))}
      </section>
    </div>
  );
}
