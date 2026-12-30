import type { CSSProperties } from 'react';

interface GrowthStep {
  when: string;
  value: string;
  measure: string;
  scope?: string;
  detail: string;
}

// Each step is annual recurring revenue (ARR) at a point in time. The cumulative
// total is a different measure, so it is shown separately below the steps.
// To add the ARR on leaving Netcore (2026), append a fourth step here.
const steps: GrowthStep[] = [
  { when: '2021', value: '₹2 CR', measure: 'ARR', detail: 'Where I started' },
  { when: '2023', value: '₹52 CR', measure: 'ARR', scope: 'WhatsApp only', detail: 'Double-digit quarter-on-quarter growth' },
  { when: 'By early 2025', value: '₹100 CR', measure: 'ARR', detail: 'Omnichannel marketing platforms' },
];

const NetcoreGrowth = () => (
  <section id="growth" aria-labelledby="growth-heading" className="bg-bg py-20">
    <div className="container mx-auto px-4">
      <div className="mx-auto max-w-5xl">
        <h2 id="growth-heading" className="mb-2 text-center text-3xl font-bold text-text md:text-4xl">
          Five years of growth at Netcore
        </h2>
        <div className="mx-auto mb-10 h-1 w-20 bg-accent" />

        <ol className="flex flex-col gap-4 md:flex-row md:items-stretch">
          {steps.map((step, index) => (
            <li
              key={step.when}
              style={{ '--rise': `${(steps.length - 1 - index) * 3}rem` } as CSSProperties}
              className={`rounded-xl2 border-2 bg-surface p-6 md:mt-[var(--rise)] md:flex-1 ${
                step.scope ? 'border-dashed border-button-bg' : 'border-button-bg/40'
              }`}
            >
              <p className="text-sm font-medium text-subt">{step.when}</p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-text">
                <span className="text-4xl font-bold">{step.value}</span>
                <span className="text-lg font-semibold">{step.measure}</span>
              </p>
              {step.scope && (
                <p className="mt-3 inline-block rounded-full bg-button-bg/20 px-3 py-1 text-sm font-medium text-text">
                  {step.scope}
                </p>
              )}
              <p className="mt-3 text-subt">{step.detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-xl2 bg-button-bg p-6 text-button-text md:flex md:items-center md:gap-8 md:p-8">
          <p className="whitespace-nowrap text-5xl font-bold">₹500 CR</p>
          <p className="mt-2 text-lg md:mt-0">
            <span className="font-semibold">Cumulative over five years, across channels.</span>{' '}
            This is the total for the whole period, not ARR.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default NetcoreGrowth;
