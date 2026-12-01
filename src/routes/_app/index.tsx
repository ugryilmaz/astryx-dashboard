import { createFileRoute } from "@tanstack/react-router";
import { CurrentBalanceCard } from "../../components/CurrentBalanceCard";

const periods = [
  {
    label: "June 2026",
    balance: 15368,
    change: 14,
    average: 18324,
    progress: 0.72,
  },
  {
    label: "May 2026",
    balance: 13682,
    change: 9,
    average: 17120,
    progress: 0.63,
  },
  {
    label: "April 2026",
    balance: 12140,
    change: 6,
    average: 15890,
    progress: 0.55,
  },
];

export const Route = createFileRoute("/_app/")({
  staticData: { title: "Dashboard" },
  component: () => {
    const { periods } = Route.useLoaderData();

    return (
      <div className="dashboard-page">
        <CurrentBalanceCard periods={periods} />
      </div>
    );
  },
  loader: () => {
    return { periods };
  },
});
