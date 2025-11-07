'use client';

import workflow from '@/automation/activepieces/diwali-multi-biz.json';

const steps = [
  {
    label: '1. Import into Activepieces',
    detail:
      'Navigate to Activepieces dashboard → Flows → Import → Upload JSON. Ensure environment secrets are configured prior to activation.',
  },
  {
    label: '2. Configure Connections',
    detail:
      'Add connectors for Supabase, Telegram, WhatsApp (Interakt), Buffer, Google Sheets, Notion. Map placeholder IDs to real resources.',
  },
  {
    label: '3. Activate Schedules',
    detail:
      'Enable hourly SKU scan, content calendar sync, storefront webhook, and lead capture triggers. Monitor run logs for the first 4 cycles.',
  },
  {
    label: '4. Extend Modules',
    detail:
      'Duplicate the affiliate and ebook branches when adding new offers. Plug analytics dashboards to Supabase tables referenced in this workflow.',
  },
];

function downloadWorkflow() {
  const json = JSON.stringify(workflow, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'diwali-multi-business-activepieces.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function WorkflowExporter() {
  return (
    <section aria-labelledby="workflow-heading">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="card relative overflow-hidden">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-start">
            <div className="space-y-5">
              <span className="badge bg-accent/20 text-accent">Activepieces Workflow</span>
              <h2 id="workflow-heading" className="section-heading text-3xl">
                Import-Ready Automation Flow
              </h2>
              <p className="text-base text-white/70">
                Pre-built orchestrator covering SKU intelligence, order fulfilment, content distribution, and lead
                nurturing across all business lines. Secrets and connection placeholders are documented inside the JSON.
              </p>
              <button
                type="button"
                onClick={downloadWorkflow}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-3 text-base font-semibold text-slate transition hover:bg-accent/80 sm:w-auto"
              >
                Download Activepieces JSON
              </button>
              <p className="text-xs text-white/50">
                File: diwali-multi-business-activepieces.json · Version {workflow.version}
              </p>
            </div>
            <div className="glass-panel space-y-5">
              <h3 className="text-lg font-semibold text-white">Deployment Checklist</h3>
              <ul className="space-y-4 text-sm text-white/70">
                {steps.map((step) => (
                  <li key={step.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-semibold text-white">{step.label}</p>
                    <p className="mt-2 text-white/70">{step.detail}</p>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl border border-warning/40 bg-warning/10 p-4 text-sm text-warning">
                Ensure you configure rate limits and fallbacks. Add a manual override toggle in Activepieces to pause any
                branch instantly while keeping monitoring online.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
