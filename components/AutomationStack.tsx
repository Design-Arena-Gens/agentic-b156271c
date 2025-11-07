import { automationStacks } from '@/data/automation';

export function AutomationStack() {
  return (
    <section id="automation" aria-labelledby="automation-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 id="automation-heading" className="section-heading">
              Automation Systems Architecture
            </h2>
            <p className="section-subheading">
              Activepieces orchestrates every layer. Workflows convert signals into execution-ready tasks, escalate
              exceptions, and sync all data across Notion HQ, Supabase, and dashboards.
            </p>
          </div>
          <span className="badge bg-accent/20 text-accent">Activepieces Native</span>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {automationStacks.map((category) => (
            <article key={category.id} className="card space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                <p className="mt-2 text-sm text-white/70">{category.description}</p>
              </div>
              <div className="space-y-5">
                {category.systems.map((system) => (
                  <div key={system.name} className="glass-panel space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-base font-semibold text-white">{system.name}</h4>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">Automation</span>
                    </div>
                    <p className="text-sm text-white/70">{system.purpose}</p>
                    <p className="text-xs uppercase tracking-wide text-white/40">Automation Flow</p>
                    <p className="text-sm text-white/70">{system.automation}</p>
                    <p className="text-xs uppercase tracking-wide text-white/40">North Star</p>
                    <p className="text-sm font-medium text-accent">{system.kpi}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
