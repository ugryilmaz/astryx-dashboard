export type BalancePeriod = {
  label: string;
  balance: number;
  change: number;
  average: number;
  progress: number;
};

export type SalesPeriod = "monthly" | "weekly" | "yearly";

type SalesBarData = {
  green: number;
  purple: number;
};

type SalesPeriodData = {
  labels: [string, string];
  first: SalesBarData;
  second: SalesBarData;
};

export type SalesData = Record<SalesPeriod, SalesPeriodData>;

export type SalesStatistics = {
  visitors: number;
  data: SalesData;
};

async function simulateLoading() {
  await new Promise((resolve) => setTimeout(resolve, 1200));
}

export async function getBalancePeriods(): Promise<BalancePeriod[]> {
  await simulateLoading();

  return [
    {
      label: "Haziran 2026",
      balance: 15368,
      change: 14,
      average: 18324,
      progress: 0.72,
    },
    {
      label: "Mayıs 2026",
      balance: 13682,
      change: 9,
      average: 17120,
      progress: 0.63,
    },
    {
      label: "Nisan 2026",
      balance: 12140,
      change: 6,
      average: 15890,
      progress: 0.55,
    },
  ];
}

export async function getSalesStatistics(): Promise<SalesStatistics> {
  await simulateLoading();

  return {
    visitors: 2025,
    data: {
      monthly: {
        labels: ["Eylül", "Kasım"],
        first: { green: 68, purple: 43 },
        second: { green: 75, purple: 36 },
      },
      weekly: {
        labels: ["1. Hafta", "2. Hafta"],
        first: { green: 48, purple: 52 },
        second: { green: 68, purple: 32 },
      },
      yearly: {
        labels: ["2025", "2026"],
        first: { green: 42, purple: 58 },
        second: { green: 71, purple: 29 },
      },
    },
  };
}
