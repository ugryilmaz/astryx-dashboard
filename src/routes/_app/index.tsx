import { createFileRoute } from "@tanstack/react-router";
import { CurrentBalanceCard } from "../../components/CurrentBalanceCard";
import { SalesStatisticsCard } from "../../components/SalesStatisticsCard";

function DashboardPage() {
  return (
    <div className="dashboard-page">
      <SalesStatisticsCard />
      <CurrentBalanceCard />
    </div>
  );
}

export const Route = createFileRoute("/_app/")({
  staticData: { title: "Kontrol Paneli" },
  component: DashboardPage,
});
