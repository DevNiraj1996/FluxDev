"use client";

import { ProjectForm } from "@/components/portfolio/ProjectForm";

export function PortfolioCreatePanel() {
  return (
    <ProjectForm
      submitLabel="Save draft"
      onSubmit={() => {
        // Local foundation only. Backend persistence comes in the next slice.
      }}
    />
  );
}
