"use client";

import { ProjectForm } from "@/components/portfolio/ProjectForm";
import type { PortfolioProjectInput } from "@/types/portfolio";

type PortfolioEditPanelProps = {
  project: PortfolioProjectInput;
};

export function PortfolioEditPanel({ project }: PortfolioEditPanelProps) {
  return (
    <ProjectForm
      initialValue={project}
      submitLabel="Update project"
      onSubmit={() => {
        // Local foundation only. Backend persistence comes in the next slice.
      }}
    />
  );
}
