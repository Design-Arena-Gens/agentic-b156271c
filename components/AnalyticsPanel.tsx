'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  BarElement,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { revenueProjection, cashVelocity } from '@/data/projections';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler, BarElement);

export function AnalyticsPanel() {
  const revenueData = {
    labels: revenueProjection.labels,
    datasets: [
      {
        label: 'Dropshipping',
        data: revenueProjection.dropshipping,
        borderColor: '#6C5CE7',
        backgroundColor: 'rgba(108, 92, 231, 0.25)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Affiliate',
        data: revenueProjection.affiliate,
        borderColor: '#00CEC9',
        backgroundColor: 'rgba(0, 206, 201, 0.25)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Freelancing',
        data: revenueProjection.freelancing,
        borderColor: '#FDCB6E',
        backgroundColor: 'rgba(253, 203, 110, 0.25)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Ebooks',
        data: revenueProjection.ebooks,
        borderColor: '#D63031',
        backgroundColor: 'rgba(214, 48, 49, 0.2)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const cashflowData = {
    labels: cashVelocity.labels,
    datasets: [
      {
        label: 'Inflow (₹ Lakhs)',
        data: cashVelocity.inflow,
        backgroundColor: '#00B894',
        borderRadius: 12,
      },
      {
        label: 'Outflow (₹ Lakhs)',
        data: cashVelocity.outflow,
        backgroundColor: '#6C5CE7',
        borderRadius: 12,
      },
    ],
  };

  return (
    <section aria-labelledby="analytics-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 id="analytics-heading" className="section-heading">
              Revenue & Cashflow Projections
            </h2>
            <p className="section-subheading">
              Forecast based on average conversion benchmarks across marketplaces, affiliates, and service retainers.
              Updated nightly via Supabase Edge Functions using live performance data.
            </p>
          </div>
          <span className="badge bg-primary/20 text-primary">Auto-updated</span>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <article className="chart-card">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Daily Revenue Trajectory</h3>
              <span className="text-xs uppercase tracking-wide text-white/40">₹ per day</span>
            </div>
            <Line
              data={revenueData}
              options={{
                responsive: true,
                plugins: {
                  legend: { labels: { color: '#E6E8FF' } },
                  tooltip: { mode: 'index', intersect: false },
                },
                interaction: { mode: 'index', intersect: false },
                scales: {
                  x: {
                    ticks: { color: '#9CA3AF' },
                    grid: { color: 'rgba(255,255,255,0.05)' },
                  },
                  y: {
                    ticks: { color: '#9CA3AF' },
                    grid: { color: 'rgba(255,255,255,0.05)' },
                  },
                },
              }}
            />
          </article>
          <article className="chart-card">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Weekly Cash Velocity</h3>
              <span className="text-xs uppercase tracking-wide text-white/40">₹ Lakhs</span>
            </div>
            <Bar
              data={cashflowData}
              options={{
                responsive: true,
                plugins: {
                  legend: { labels: { color: '#E6E8FF' } },
                },
                scales: {
                  x: {
                    stacked: false,
                    ticks: { color: '#9CA3AF' },
                    grid: { color: 'rgba(255,255,255,0.05)' },
                  },
                  y: {
                    stacked: false,
                    ticks: { color: '#9CA3AF' },
                    grid: { color: 'rgba(255,255,255,0.05)' },
                  },
                },
              }}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
