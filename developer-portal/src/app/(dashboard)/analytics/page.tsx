import { SectionCard } from "@/components/dashboard/SectionCard";
import { Card, CardBody } from "@/components/shared/UI";

export default function AnalyticsPage() {
  const kpis = [
    { label: "Profile views", value: "1,234", trend: "+12%" },
    { label: "Resume opens", value: "538", trend: "+8%" },
    { label: "Portfolio clicks", value: "317", trend: "+19%" },
    { label: "Recruiter replies", value: "42", trend: "+5%" },
  ];

  const weeklyActivity = [34, 55, 42, 68, 74, 63, 81];

  return (
    <SectionCard
      eyebrow="Analytics"
      title="Track profile traction and recruiter engagement"
      description="Monitor the performance of your profile, resume, and portfolio links so you can optimize what recruiters see first."
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((kpi) => (
            <Card key={kpi.label} variant="default">
              <CardBody className="space-y-2 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--gray-600)]">
                  {kpi.label}
                </p>
                <p className="text-3xl font-bold text-[var(--gray-900)]">{kpi.value}</p>
                <p className="inline-flex rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-[var(--success)]">
                  {kpi.trend} this month
                </p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card variant="elevated" className="lg:col-span-2">
            <CardBody className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[var(--gray-900)]">Weekly Profile Activity</h3>
                <span className="text-xs font-medium text-[var(--gray-600)]">Last 7 days</span>
              </div>
              <div className="flex h-48 items-end gap-3">
                {weeklyActivity.map((value, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-md bg-[var(--primary-light)]"
                      style={{ height: `${value}%` }}
                    />
                    <span className="text-[11px] font-medium text-[var(--gray-500)]">
                      {"SMTWTFS"[index]}
                    </span>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          <Card variant="muted">
            <CardBody className="space-y-4 p-6">
              <h3 className="text-lg font-semibold text-[var(--gray-900)]">Top discovery channels</h3>
              <div className="space-y-3">
                {[
                  { source: "Direct profile link", pct: "42%" },
                  { source: "Recruiter search", pct: "33%" },
                  { source: "Shared resume URL", pct: "25%" },
                ].map((item) => (
                  <div key={item.source} className="rounded-lg border border-[var(--line-subtle)] bg-white p-3">
                    <p className="text-sm font-medium text-[var(--gray-800)]">{item.source}</p>
                    <p className="mt-1 text-xs text-[var(--gray-600)]">{item.pct} of visits</p>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </SectionCard>
  );
}
