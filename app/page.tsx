import { Hero } from '@/components/Hero';
import { MetricGrid } from '@/components/MetricGrid';
import { BlueprintGrid } from '@/components/BlueprintGrid';
import { AutomationStack } from '@/components/AutomationStack';
import { RoadmapTimeline } from '@/components/RoadmapTimeline';
import { FlywheelDeck } from '@/components/FlywheelDeck';
import { ToolingMatrix } from '@/components/ToolingMatrix';
import { WorkflowExporter } from '@/components/WorkflowExporter';
import { AnalyticsPanel } from '@/components/AnalyticsPanel';

export default function Page() {
  return (
    <main className="pb-24">
      <Hero />
      <MetricGrid />
      <BlueprintGrid />
      <AutomationStack />
      <WorkflowExporter />
      <AnalyticsPanel />
      <RoadmapTimeline />
      <FlywheelDeck />
      <ToolingMatrix />
      <section className="mt-16">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <div className="card space-y-6">
            <h2 className="text-2xl font-semibold text-white">Operator Commandments</h2>
            <ol className="space-y-3 text-sm text-white/70">
              <li>
                Maintain daily CEO stand-up with AI dashboards. Approve overrides and capital allocation decisions only.
              </li>
              <li>
                Expand product and content pipelines weekly. Automations handle fulfilment, but the system compounds with
                fresh offers.
              </li>
              <li>
                Keep a 72-hour experiment cadence. Each failed test provides signal — reroute workflows instead of
                pausing momentum.
              </li>
              <li>
                Document every win in the Notion HQ; this feeds the testimonial flywheel and investor readiness.
              </li>
            </ol>
            <p className="text-xs text-white/50">
              Designed for solo operators hitting multi-crore revenue using only AI leverage. Diwali blitz is the first
              milestone — the system extends into Q1 FY25 with additional business verticals and capital partnerships.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
