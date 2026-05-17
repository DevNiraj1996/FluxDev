import { ThemeManagementPanel } from "@/components/admin/ThemeManagementPanel";
import { Card, CardHeader, CardBody } from "@/components/shared/Card";

export default function ThemesPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900">Theme Management</h1>
        </CardHeader>
        <CardBody>
          <p className="text-slate-600">
            Manage and configure platform themes for different roles and applications.
          </p>
        </CardBody>
      </Card>

      <ThemeManagementPanel />
    </div>
  );
}
