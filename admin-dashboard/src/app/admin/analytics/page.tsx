import { AnalyticsPanel } from "@/components/admin/AnalyticsPanel";
import { Card, CardHeader, CardBody } from "@/components/shared/Card";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900">Platform Analytics</h1>
        </CardHeader>
        <CardBody>
          <p className="text-slate-600">
            Comprehensive analytics showing user growth, activity metrics, and system health.
          </p>
        </CardBody>
      </Card>

      <AnalyticsPanel />
    </div>
  );
}
