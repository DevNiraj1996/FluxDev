import { PortfolioCreatePanel } from "@/components/portfolio/PortfolioCreatePanel";
import { SectionCard } from "@/components/dashboard/SectionCard";

export default function CreatePortfolioPage() {
  return (
    <SectionCard
      eyebrow="Portfolio create"
      title="Project form"
      description="Create or update a portfolio project using the documented title, description, GitHub link, and live URL fields."
    >
      <div className="rounded-3xl bg-white p-5">
        <PortfolioCreatePanel />
      </div>
    </SectionCard>
  );
}
