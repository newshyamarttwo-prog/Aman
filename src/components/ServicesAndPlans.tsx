import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PlanItem, SERVICE_PLANS, SERVICES } from '../data/siteContent';

interface ServicesAndPlansProps {
  onSelectPlan: (plan: PlanItem) => void;
}

export function ServicesAndPlans({ onSelectPlan }: ServicesAndPlansProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <>
      {/* Services Section */}
      <section id="services" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700">Cooperative Offerings</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Practical financial tools structured for member savings, community investments,
              affordable borrowing, and digital reporting.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7"
              >
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tabular text-sm font-semibold text-blue-700">
                      {service.number}.
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-base text-slate-600">{service.description}</p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Plans Section */}
      <section
        id="service-plans"
        className="border-b border-slate-200 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-700">Flexible Group Tiers</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Service Plans
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Choose a package suited to your cooperative size—start free today and scale as
                your community grows.
              </p>
            </div>

            {/* Interactive Segmented Billing Toggle */}
            <div
              role="group"
              aria-label="Billing interval"
              className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-slate-100 p-1"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`min-h-9 rounded-md px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`min-h-9 rounded-md px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  billingCycle === 'annual'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Annual
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border p-6 ${
                  plan.featured
                    ? 'border-blue-700 bg-slate-50'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 min-h-10 text-sm text-slate-600">{plan.subtitle}</p>

                  <div className="mt-5 border-y border-slate-200 py-4">
                    <p className="font-mono-tabular text-2xl font-bold text-slate-950">
                      {billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                    </p>
                    <p className="mt-1 font-mono-tabular text-xs text-slate-500">
                      {billingCycle === 'monthly'
                        ? `or ${plan.annualPrice}`
                        : `or ${plan.monthlyPrice}`}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`mt-7 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    plan.featured
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>Buy Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
