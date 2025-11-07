import { businessBlueprints } from '@/data/blueprints';
import { BoltIcon, CpuChipIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';

const iconMap = [BoltIcon, CpuChipIcon, RocketLaunchIcon];

export function BlueprintGrid() {
  return (
    <section id="blueprints" aria-labelledby="blueprints-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 id="blueprints-heading" className="section-heading">
              Business Blueprints
            </h2>
            <p className="section-subheading">
              Each blueprint is an operationally-ready business line with platform coverage, automation stack, KPIs, and
              AI execution recipes. Deploy the mix or focus on the highest leverage track.
            </p>
          </div>
          <div className="glass-panel max-w-sm text-sm text-white/70">
            <p className="font-semibold text-white">Execution Guidance</p>
            <p className="mt-2">
              Import the automation workflow, run the launch script, and monitor KPIs via the shared Metabase board. All
              playbooks are ready for scale on day one.
            </p>
          </div>
        </div>
        <div className="space-y-10">
          {businessBlueprints.map((blueprint, index) => {
            const Icon = iconMap[index % iconMap.length];
            return (
              <article key={blueprint.id} className="card">
                <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
                  <div className="space-y-4 lg:w-2/3">
                    <div className="flex items-center gap-3 text-sm text-white/60">
                      <Icon className="h-6 w-6 text-accent" />
                      <span>{blueprint.launchTimeline}</span>
                      <span className="hidden h-1 w-1 rounded-full bg-white/30 sm:inline" />
                      <span>Platforms: {blueprint.targetPlatforms.join(', ')}</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-white">{blueprint.title}</h3>
                    <div className="grid gap-5 md:grid-cols-2">
                      <div className="glass-panel">
                        <h4 className="text-sm uppercase tracking-wide text-white/60">Automation Stack</h4>
                        <ul className="mt-3 space-y-2 text-sm text-white/80">
                          {blueprint.automationStack.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-accent">▹</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="glass-panel">
                        <h4 className="text-sm uppercase tracking-wide text-white/60">Monetization</h4>
                        <ul className="mt-3 space-y-2 text-sm text-white/80">
                          {blueprint.monetization.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-accent">▹</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="glass-panel divide-y divide-white/5">
                      {blueprint.aiPlaybooks.map((playbook) => (
                        <div key={playbook.name} className="space-y-2 py-3 first:pt-0 last:pb-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-base font-semibold text-white">{playbook.name}</h4>
                            <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-white/60">
                              AI Playbook
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-white/70">{playbook.description}</p>
                          <p className="text-xs uppercase tracking-wide text-white/50">Tooling</p>
                          <p className="text-sm text-white/70">{playbook.tooling.join(' · ')}</p>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {blueprint.kpis.map((kpi) => (
                        <div key={kpi.label} className="glass-panel text-center">
                          <p className="metric">{kpi.label}</p>
                          <p className="metric-value">{kpi.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
