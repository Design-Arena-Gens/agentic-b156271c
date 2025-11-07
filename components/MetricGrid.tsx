import { missionMetrics } from '@/data/metrics';

export function MetricGrid() {
  return (
    <section aria-labelledby="metrics">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <h2 id="metrics" className="section-heading">
              Mission Metrics
            </h2>
            <p className="section-subheading">
              Real-time targets calibrated for the Diwali blitz. Automatically recalibrated via analytics pipeline that
              pulls from marketplaces, ad accounts, and financial ledgers.
            </p>
          </div>
          <span className="badge bg-success/20 text-success">Live Sync</span>
        </div>
        <div className="grid-auto-fit">
          {missionMetrics.map((metric) => (
            <article key={metric.id} className="stat-card">
              <div className="flex items-center justify-between text-sm text-white/60">
                <span>{metric.label}</span>
                <span className={metric.positive ? 'text-success' : 'text-warning'}>{metric.delta}</span>
              </div>
              <p className="text-4xl font-semibold text-white">{metric.value}</p>
              <p className="text-sm leading-relaxed text-white/70">{metric.narrative}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
