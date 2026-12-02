import { ArrowRight, Download, Landmark, UserPlus } from 'lucide-react';
import { SITE_BRAND } from '../data/siteContent';

interface HeroSectionProps {
  activeUser: { username: string; groupName: string } | null;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
  onOpenDownloadApp: () => void;
  onOpenDashboard: () => void;
}

const TRUST_STRIP = [
  {
    label: 'Ownership',
    value: 'Member-Owned',
    detail: 'Governed by and for community groups',
  },
  {
    label: 'Ledger',
    value: '100% Logged',
    detail: 'Every deposit & loan transparently recorded',
  },
  {
    label: 'Rates',
    value: 'Fair Interest',
    detail: 'Designed for shared growth, not burden',
  },
  {
    label: 'Access',
    value: 'Web & Android',
    detail: 'Live dashboards, reports & mobile app',
  },
];

export function HeroSection({
  activeUser,
  onOpenLogin,
  onOpenRegister,
  onOpenDownloadApp,
  onOpenDashboard,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-white py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>{SITE_BRAND.name}</span>
              <span aria-hidden="true">·</span>
              <span>Cooperative Community Banking</span>
              <span aria-hidden="true">·</span>
              <span>Kalaiya, Bara</span>
            </div>

            <h1
              className="text-balance font-display font-extrabold tracking-tight text-slate-950"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.08 }}
            >
              {SITE_BRAND.tagline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {SITE_BRAND.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {activeUser ? (
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                  <span>Open Member Dashboard</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>Login</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <UserPlus className="h-4 w-4 text-slate-700" aria-hidden="true" />
                <span>Register</span>
              </button>

              <button
                type="button"
                onClick={onOpenDownloadApp}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-900 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download App</span>
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              {SITE_BRAND.apkVersion} · Direct Android APK &amp; instant browser dashboard access
            </p>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 lg:min-h-[380px]">
              <img
                src="/src/assets/images/hero_aman_ai_banking_1796200140812.jpg"
                alt="Aman AI cooperative community banking space"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-medium text-slate-200">
                  Aman AI Cooperative Platform
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug">
                  Save, invest, and manage group finances with full clarity.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Cooperative Proof Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STRIP.map((item) => (
            <div key={item.label} className="bg-slate-50 p-5">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1 font-display text-lg font-bold text-slate-950">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
