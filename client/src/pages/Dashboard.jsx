import AppLayout from "@/components/layout/AppLayout";
import StatsCards from "@/components/dashboard/StatsCards";
import RecentUpdates from "@/components/dashboard/RecentUpdates";
import TasksAssigned from "@/components/dashboard/TasksAssigned";
import StudentsSection from "@/components/dashboard/StudentsSection";
import ClassesSection from "@/components/dashboard/ClassesSection";

export default function Dashboard() {
  return (
    <AppLayout>
      <StatsCards />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
        <div className="xl:col-span-2 space-y-6">
          <RecentUpdates />
          <TasksAssigned />
        </div>

        <div className="space-y-6">
          <ClassesSection />
          <StudentsSection />
        </div>
      </div>
    </AppLayout>
  );
}
