import { toolingMatrix } from '@/data/tooling';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

export function ToolingMatrix() {
  return (
    <section aria-labelledby="tooling-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 max-w-3xl">
          <h2 id="tooling-heading" className="section-heading">
            Free Automation Stack Selection
          </h2>
          <p className="section-subheading">
            Curated stack using free or open-source platforms. Activepieces is the primary orchestrator — expands with
            modular connectors and custom code when required.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {toolingMatrix.map((cluster) => (
            <article key={cluster.id} className="card space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-white">{cluster.title}</h3>
                <p className="mt-3 text-sm text-white/70">{cluster.summary}</p>
              </div>
              <div className="space-y-4">
                {cluster.tools.map((tool) => (
                  <a
                    key={tool.name}
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-panel block transition hover:border-accent/40 hover:bg-white/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold text-white">{tool.name}</p>
                        <p className="text-xs uppercase tracking-wide text-white/40">{tool.category}</p>
                      </div>
                      <ArrowTopRightOnSquareIcon className="h-5 w-5 text-accent" />
                    </div>
                    <p className="mt-3 text-sm text-white/70">{tool.notes}</p>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
