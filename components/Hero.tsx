'use client';

import { useMemo } from 'react';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

const heroHighlights = [
  {
    label: 'Mission',
    value: 'Launch 4 AI-led revenue streams in 15 days and hit ₹1cr runway.',
  },
  {
    label: 'Operating System',
    value: 'Agentic automation stack powered by Activepieces, Supabase, and Next.js HQ.',
  },
  {
    label: 'Advantage',
    value: '25-year multi-domain expertise distilled into executable AI playbooks.',
  },
];

export function Hero() {
  const badges = useMemo(
    () => [
      'Ultimate AI Global Employee',
      'Diwali Blitz 2024',
      'Automation Coverage > 90%'
    ],
    []
  );

  return (
    <header className="relative overflow-hidden pb-16 pt-12">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[220px] bg-[radial-gradient(circle_at_top,rgba(108,92,231,0.35),rgba(0,0,0,0))]" />
        <div className="absolute inset-x-0 bottom-0 h-[260px] bg-[radial-gradient(circle_at_bottom,rgba(0,206,201,0.25),rgba(0,0,0,0))]" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-8">
        <div className="flex flex-wrap gap-3">
          {badges.map((badge) => (
            <span key={badge} className="badge text-white/90">
              {badge}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[3fr_2fr] lg:items-end">
          <div className="space-y-6">
            <h1 className="text-4xl font-display font-semibold capitalize leading-tight text-white sm:text-5xl lg:text-6xl">
              Agentic Automation Command Center
            </h1>
            <p className="max-w-3xl text-lg text-white/70 sm:text-xl">
              Architecting an AI-only enterprise portfolio that delivers massive, compounding revenue across
              dropshipping, affiliate marketing, freelancing pods, and digital IP launches — without manual teams.
              Every workflow is pre-built, orchestrated, and tuned for Indian market velocity.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#execution"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white shadow-lg shadow-primary/40 transition hover:bg-primary/80"
              >
                Launch Execution Deck
                <ArrowTopRightOnSquareIcon className="h-5 w-5" />
              </a>
              <a
                href="#automation"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white/80 transition hover:border-accent hover:text-white"
              >
                View Automation Stack
              </a>
            </div>
          </div>
          <div className="glass-panel space-y-5">
            <h2 className="text-lg font-semibold text-white">Outcome Dashboard</h2>
            <ul className="space-y-4">
              {heroHighlights.map((item) => (
                <li key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm uppercase tracking-wide text-white/50">{item.label}</p>
                  <p className="mt-2 text-base text-white/80">{item.value}</p>
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/60">
              Operate as a solo founder with an elite AI crew executing workflows 24/7 with minimal oversight. The
              system expands with new businesses without rework.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
