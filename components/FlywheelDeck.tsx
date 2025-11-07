import { flywheels } from '@/data/flywheels';

export function FlywheelDeck() {
  return (
    <section aria-labelledby="flywheel-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-12 max-w-3xl">
          <h2 id="flywheel-heading" className="section-heading">
            Growth Flywheels
          </h2>
          <p className="section-subheading">
            Closed-loop systems that compound reach, conversion, and customer retention. Each stage is fully automated
            with fail-safes and manual override playbooks.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {flywheels.map((flywheel) => (
            <article key={flywheel.id} className="card space-y-5">
              <div>
                <h3 className="text-2xl font-semibold text-white">{flywheel.title}</h3>
                <p className="mt-3 text-sm text-white/70">{flywheel.description}</p>
              </div>
              <div className="space-y-4">
                {flywheel.stages.map((stage, index) => (
                  <div key={stage.name} className="glass-panel">
                    <div className="flex items-center justify-between text-sm text-white/50">
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-wide">
                        Stage {index + 1}
                      </span>
                      <span>{stage.name}</span>
                    </div>
                    <p className="mt-3 text-sm text-white/70">{stage.objective}</p>
                    <p className="mt-2 text-xs uppercase tracking-wide text-white/40">Automation Stack</p>
                    <p className="text-sm text-white/70">{stage.automation}</p>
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
