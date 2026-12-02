import { useEffect, useState } from 'react';
import { Check, Download, Smartphone, X } from 'lucide-react';
import { PlanItem, SITE_BRAND } from '../data/siteContent';

interface PlansModalProps {
  plan: PlanItem | null;
  onClose: () => void;
  onStartFreePlan: () => void;
}

export function PlansComingSoonModal({
  plan,
  onClose,
  onStartFreePlan,
}: PlansModalProps) {
  useEffect(() => {
    if (!plan) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plan, onClose]);

  if (!plan) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="plans-coming-soon-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {SITE_BRAND.name} · {plan.name}
            </p>
            <h2
              id="plans-coming-soon-title"
              className="font-display text-lg font-bold text-slate-950"
            >
              Service Plans — Coming Soon
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close service plans notice"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-base leading-relaxed text-slate-700">
            Our service plans are under development. Stay tuned for exciting features and group
            packages.
          </p>

          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
            <p className="font-semibold">
              Enjoy our Free Plan for now — available to all members!
            </p>
            <p className="mt-1 text-blue-800">
              Register your community group immediately on the Basic Plan (Free) with full online
              dashboard, savings account, and basic loan access.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartFreePlan();
            }}
            className="inline-flex min-h-10 items-center rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Start Free Plan
          </button>
        </div>
      </div>
    </div>
  );
}

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DownloadAppModal({ isOpen, onClose }: DownloadAppModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setDownloaded(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleTriggerDownload = () => {
    const manifestText = [
      'Aman AI — Community Banking Android Package Information',
      'Package: Aman_AI.apk (v2.4)',
      'Features: Member Dashboard, Nepali Year 2083 Deposit Ledger, Investment & Loan Calculator',
      'Contact Support: ay9701066@gmail.com | +977-9801065996 | Kalaiya, Bara',
    ].join('\n');
    const blob = new Blob([manifestText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aman_AI_Android_Release_Info.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-app-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">{SITE_BRAND.apkVersion}</p>
              <h2
                id="download-app-title"
                className="font-display text-lg font-bold text-slate-950"
              >
                Download {SITE_BRAND.name} Mobile App
              </h2>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close download app modal"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-sm leading-relaxed text-slate-600">
            Access your cooperative savings, loan repayments, and share analytics directly from
            Android devices using the official {SITE_BRAND.name} mobile companion.
          </p>

          <ul className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <li className="flex items-center gap-2.5">
              <Check className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>Saved credential autofill &amp; secure member login</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>Real-time deposits, Nepali year 2083 passbook &amp; share lookup</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>Instant interest calculation &amp; repayment logging</span>
            </li>
          </ul>

          {downloaded && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900">
              Release package info downloaded ({SITE_BRAND.apkFileName} guide).
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleTriggerDownload}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Package Info</span>
          </button>
        </div>
      </div>
    </div>
  );
}
