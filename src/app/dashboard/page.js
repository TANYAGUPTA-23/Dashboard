import DashboardHeader from "@/components/layout/DashboardHeader";
import StatsCards from "@/components/cards/StatsCards";
import SalesChart from "@/components/charts/SalesChart";
import SubscriptionsChart from "@/components/charts/SubscriptionsChart";
import PaymentsTable from "@/components/tables/PaymentsTable";
import TeamMembers from "@/components/cards/TeamMembers";

export default function DashboardPage() {
  return (
    <div className="max-w-[1920px] mx-auto p-6 space-y-8">
      <div className="p-6 space-y-6">
        <DashboardHeader />
        <StatsCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SalesChart />
          </div>
          <SubscriptionsChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PaymentsTable />
          </div>
          <TeamMembers />
        </div>
      </div>
    </div>
  );
}
