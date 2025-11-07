import { roadmap } from '@/data/roadmap';

export function RoadmapTimeline() {
  return (
    <section id="execution" aria-labelledby="execution-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 max-w-3xl">
          <h2 id="execution-heading" className="section-heading">
            30-Day Execution Roadmap
          </h2>
          <p className="section-subheading">
            Sprints orchestrated by the automation stack. Each milestone is preloaded into Activepieces to trigger tasks,
            updates, and stakeholder notifications so you operate as CEO with AI crews executing in parallel.
          </p>
        </div>
        <div className="timeline space-y-10">
          {roadmap.map((phase) => (
            <article key={phase.id} className="timeline-item">
              <div className="card space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-primary">{phase.title}</span>
                  <span>{phase.timeframe}</span>
                </div>
                <p className="text-base text-white/80">{phase.focus}</p>
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm uppercase tracking-wide text-white/50">Key Deliverables</h3>
                    <ul className="mt-3 space-y-2 text-sm text-white/70">
                      {phase.deliverables.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm uppercase tracking-wide text-white/50">Success Indicators</h3>
                    <ul className="mt-3 space-y-2 text-sm text-white/70">
                      {phase.success.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
