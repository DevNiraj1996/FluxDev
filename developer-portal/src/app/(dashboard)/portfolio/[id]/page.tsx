import { PortfolioEditPanel } from "@/components/portfolio/PortfolioEditPanel";
import { SectionCard } from "@/components/dashboard/SectionCard";

type PageProps = {
  params: {
    id: string;
  };
};

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: "demo-project" }];
}

export default function PortfolioDetailPage({ params }: PageProps) {
  const { id } = params;

  const project = {
    title: `Project ${id}`,
    description: "Update the portfolio project fields using this detail route placeholder.",
    githubUrl: "https://github.com/example/project",
    liveUrl: "https://example.com",
  };

  return (
    <SectionCard
      eyebrow="Portfolio detail"
      title={`Project ${id}`}
      description="Dynamic route placeholder for editing an existing project entry."
    >
      <div className="rounded-3xl bg-white p-5">
        <PortfolioEditPanel project={project} />
      </div>
    </SectionCard>
  );
}
