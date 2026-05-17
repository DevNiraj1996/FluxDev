import { PortfolioManager } from "@/components/portfolio/PortfolioManager";
import { SectionCard } from "@/components/dashboard/SectionCard";

export default function PortfolioPage() {
  return (
    <SectionCard
      eyebrow="Portfolio"
      title="Curate the projects that explain your craft."
      description="This route now shows a working local portfolio board with the documented project fields and a reusable project form."
      href="/portfolio/create"
      cta="Open form page"
    >
      <PortfolioManager />
    </SectionCard>
  );
}
