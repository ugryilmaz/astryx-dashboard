import { useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChartBarSquareIcon,
} from "@heroicons/react/24/outline";
import { formatCurrency } from "../utils/formatCurrency";

const gaugePath = "M 50 178 A 130 130 0 0 1 310 178";

type BalancePeriod = {
  label: string;
  balance: number;
  change: number;
  average: number;
  progress: number;
};

type CurrentBalanceCardProps = {
  periods: BalancePeriod[];
};

export function CurrentBalanceCard({ periods }: CurrentBalanceCardProps) {
  const [periodIndex, setPeriodIndex] = useState(0);
  const period = periods[periodIndex];
  const markerAngle = Math.PI + Math.PI * period.progress;
  const markerX = 180 + 82 * Math.cos(markerAngle);
  const markerY = 178 + 82 * Math.sin(markerAngle);

  const movePeriod = (direction: -1 | 1) => {
    setPeriodIndex(
      (currentIndex) =>
        (currentIndex + direction + periods.length) % periods.length,
    );
  };

  return (
    <section className="balance-card" aria-labelledby="balance-card-title">
      <header className="balance-card-header">
        <div>
          <h2 id="balance-card-title">Current balance</h2>
          <p>{period.label}</p>
        </div>
        <div className="balance-card-controls">
          <button
            type="button"
            aria-label="Previous period"
            onClick={() => movePeriod(-1)}
          >
            <ArrowLeftIcon aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next period"
            onClick={() => movePeriod(1)}
          >
            <ArrowRightIcon aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="balance-panel">
        <div className="balance-icon" aria-hidden="true">
          <ChartBarSquareIcon />
        </div>

        <div className="balance-details">
          <p className="balance-change">
            <strong>{period.change}%</strong>
            <span aria-label="increased">
              <ArrowUpRightIcon aria-hidden="true" />
            </span>
          </p>
          <p className="balance-average">
            Avg. score: {formatCurrency(period.average)}
          </p>
        </div>

        <svg
          className="balance-gauge"
          viewBox="0 0 360 260"
          role="img"
          aria-label={`Balance ${formatCurrency(period.balance)}, ${period.change}% change`}
        >
          <defs>
            <pattern
              id="balance-gauge-hatch"
              width="8"
              height="8"
              patternTransform="rotate(135)"
              patternUnits="userSpaceOnUse"
            >
              <path d="M 0 0 V 8" stroke="#54835a" strokeWidth="2" />
            </pattern>
          </defs>
          <path
            className="balance-gauge-track"
            d={gaugePath}
            pathLength="100"
          />
          <path
            className="balance-gauge-fill"
            d={gaugePath}
            pathLength="100"
            strokeDasharray="100 100"
            strokeDashoffset={100 - period.progress * 100}
          />
          <circle
            className="balance-gauge-marker"
            cx={markerX}
            cy={markerY}
            r="6"
          />
          <text className="balance-gauge-value" x="180" y="238">
            {formatCurrency(period.balance)}
          </text>
        </svg>
      </div>
    </section>
  );
}
