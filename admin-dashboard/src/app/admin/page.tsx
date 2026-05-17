import { AnalyticsPanel } from "@/components/admin/AnalyticsPanel";
import { ThemeManagementPanel } from "@/components/admin/ThemeManagementPanel";
import { Card, CardBody, CardHeader } from "@/components/shared/Card";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
        </CardHeader>
        <CardBody>
          <p className="text-slate-600">
            Welcome to the FluxDev admin control center. Manage platform analytics, configure themes, and monitor system health from this dashboard.
          </p>
        </CardBody>
      </Card>

      {/* Analytics Panel */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Platform Analytics</h2>
        <AnalyticsPanel />
      </div>

      {/* Theme Management Panel */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Theme Management</h2>
        <ThemeManagementPanel />
      </div>
    </div>
  );
}
