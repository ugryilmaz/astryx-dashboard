import { useState } from "react";
import type { CSSProperties } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useQuery } from "@tanstack/react-query";
import { getSalesStatistics, type SalesPeriod } from "../data/data";

export function SalesStatisticsCard() {
  const {
    data: statistics,
    isPending,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["sales-statistics"],
    queryFn: getSalesStatistics,
  });
  const [period, setPeriod] = useState<SalesPeriod>("monthly");

  if (isPending) {
    return (
      <section
        className="sales-statistics-card"
        aria-labelledby="sales-statistics-title"
      >
        <h2 id="sales-statistics-title">Satış istatistikleri</h2>
        <p role="status">Satış verileri yükleniyor...</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section
        className="sales-statistics-card"
        aria-labelledby="sales-statistics-title"
      >
        <h2 id="sales-statistics-title">Satış istatistikleri</h2>
        <p role="alert">Satış verileri alınamadı: {error.message}</p>
        <button type="button" onClick={() => refetch()}>
          Yeniden dene
        </button>
      </section>
    );
  }

  const { visitors, data } = statistics;
  const chartData = data[period];

  const firstBarStyle = {
    "--green-height": `${chartData.first.green}%`,
    "--purple-height": `${chartData.first.purple}%`,
  } as CSSProperties;
  const secondBarStyle = {
    "--green-height": `${chartData.second.green}%`,
    "--purple-height": `${chartData.second.purple}%`,
  } as CSSProperties;

  return (
    <section
      className="sales-statistics-card"
      aria-labelledby="sales-statistics-title"
    >
      <header className="sales-statistics-header">
        <div>
          <h2 id="sales-statistics-title">Satış istatistikleri</h2>
          <p>1 gün önce güncellendi</p>
        </div>

        <label className="sales-period-select">
          <span className="sr-only">İstatistik dönemi</span>
          <select
            value={period}
            aria-label="İstatistik dönemi"
            onChange={(event) => setPeriod(event.target.value as SalesPeriod)}
          >
            <option value="monthly">Aylık</option>
            <option value="weekly">Haftalık</option>
            <option value="yearly">Yıllık</option>
          </select>
          <ChevronDownIcon aria-hidden="true" />
        </label>
      </header>

      <div className="sales-statistics-content">
        <div className="sales-visitors">
          <p>
            Ziyaretçi
            <span aria-hidden="true">↗</span>
          </p>
          <strong>{visitors.toLocaleString("en-US")}</strong>
        </div>

        <div className="sales-chart" aria-label="Satış istatistikleri grafiği">
          <div className="sales-month">
            <span className="sales-month-label">{chartData.labels[0]}</span>
            <div
              className="sales-bar"
              style={firstBarStyle}
              aria-label={`${chartData.labels[0]} sales`}
            >
              <span className="sales-bar-green" />
              <span className="sales-bar-purple" />
            </div>
          </div>

          <div className="sales-month">
            <span className="sales-month-label">{chartData.labels[1]}</span>
            <div
              className="sales-bar"
              style={secondBarStyle}
              aria-label={`${chartData.labels[1]} sales`}
            >
              <span className="sales-bar-green" />
              <span className="sales-bar-purple" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
