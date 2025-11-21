import { Users, UsersRound } from "lucide-react";
import { employees, teams, logs, users } from "@/lib/data";
import { StatCard } from "@/components/dashboard/stat-card";
import { RecentActivity } from "@/components/dashboard/recent-activity";

export default function DashboardPage() {
  // In a real app, this data would be fetched from an API
  const totalEmployees = employees.length;
  const totalTeams = teams.length;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Employees" value={totalEmployees} icon={Users} />
        <StatCard title="Total Teams" value={totalTeams} icon={UsersRound} />
        {/* Additional stat cards can be added here */}
      </div>
      <div>
        <RecentActivity logs={logs} users={users}/>
      </div>
    </div>
  );
}
