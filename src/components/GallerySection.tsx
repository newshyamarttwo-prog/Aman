import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/siteContent';

function GalleryPreviewVisual({ id }: { id: string }) {
  switch (id) {
    case 'financial-dashboard':
      return (
        <div className="grid grid-cols-2 gap-2 p-3 font-mono-tabular text-xs">
          <div className="rounded-lg bg-emerald-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Net Balance</div>
            <div className="mt-0.5 text-sm font-bold">5,000.00</div>
          </div>
          <div className="rounded-lg bg-cyan-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Total Investments</div>
            <div className="mt-0.5 text-sm font-bold">500.00</div>
          </div>
          <div className="rounded-lg bg-slate-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Total Deposits</div>
            <div className="mt-0.5 text-sm font-bold">5,000.00</div>
          </div>
          <div className="rounded-lg bg-emerald-800 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Interest Gain</div>
            <div className="mt-0.5 text-sm font-bold">0.00</div>
          </div>
          <div className="rounded-lg bg-rose-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Total Withdrawals</div>
            <div className="mt-0.5 text-sm font-bold">0.00</div>
          </div>
          <div className="rounded-lg bg-rose-800 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Total Expenses</div>
            <div className="mt-0.5 text-sm font-bold">0.00</div>
          </div>
        </div>
      );

    case 'group-dashboard':
      return (
        <div className="grid grid-cols-2 gap-2 p-3 font-mono-tabular text-xs">
          <div className="rounded-lg bg-blue-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Amount Remaining</div>
            <div className="mt-0.5 text-sm font-bold">4,500.00</div>
          </div>
          <div className="rounded-lg bg-rose-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Amount per Share</div>
            <div className="mt-0.5 text-sm font-bold">1,000.00</div>
          </div>
          <div className="rounded-lg bg-cyan-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Active Members</div>
            <div className="mt-0.5 text-sm font-bold">2</div>
          </div>
          <div className="rounded-lg bg-blue-800 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Total Share</div>
            <div className="mt-0.5 text-sm font-bold">5</div>
          </div>
          <div className="rounded-lg bg-emerald-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Group Total Deposits</div>
            <div className="mt-0.5 text-sm font-bold">5,000.00</div>
          </div>
          <div className="rounded-lg bg-sky-700 p-2.5 text-white">
            <div className="text-[10px] opacity-85">Group Total Shares</div>
            <div className="mt-0.5 text-sm font-bold">5</div>
          </div>
        </div>
      );

    case 'members-action':
      return (
        <div className="flex flex-col justify-between p-3.5 text-xs">
          <div className="mb-2 flex items-center justify-between border-b border-slate-200 pb-1.5 font-semibold text-slate-900">
            <span>Add Member</span>
            <span className="font-mono-tabular text-blue-700">ID #138</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Member Name</div>
              <div className="font-medium text-slate-800">Aman</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Joining Date</div>
              <div className="font-mono-tabular font-medium text-slate-800">2026-12-02</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Mobile</div>
              <div className="font-mono-tabular font-medium text-slate-800">9801065996</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Shares</div>
              <div className="font-mono-tabular font-medium text-slate-800">1 Share</div>
            </div>
          </div>
          <div className="mt-2.5 rounded bg-emerald-700 py-1.5 text-center text-[11px] font-semibold text-white">
            Save Member
          </div>
        </div>
      );

    case 'deposits-action':
      return (
        <div className="flex flex-col justify-between p-3.5 text-xs">
          <div className="mb-2 rounded bg-blue-700 px-2.5 py-1.5 font-semibold text-white">
            Deposit Entry
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Current Balance</div>
              <div className="font-mono-tabular font-semibold text-slate-900">NPR 3,000.00</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Deposit Year (Nepali)</div>
              <div className="font-mono-tabular font-semibold text-slate-900">2083 · Verified</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Nepali Month</div>
              <div className="font-medium text-slate-800">Shrawan</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Verification</div>
              <div className="font-semibold text-emerald-700">Verified</div>
            </div>
          </div>
          <div className="mt-2.5 rounded bg-blue-700 py-1.5 text-center text-[11px] font-semibold text-white">
            Save Deposit
          </div>
        </div>
      );

    case 'investments-action':
      return (
        <div className="flex flex-col justify-between p-3.5 text-xs">
          <div className="mb-2 rounded bg-blue-700 px-2.5 py-1.5 font-semibold text-white">
            Add Investment / Loan
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Member</div>
              <div className="font-medium text-slate-800">Select Member</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Principal Amount</div>
              <div className="font-mono-tabular font-semibold text-slate-900">NPR 500.00</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Annual Interest (%)</div>
              <div className="font-mono-tabular font-semibold text-slate-900">12.00%</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Start Date</div>
              <div className="font-mono-tabular font-medium text-slate-800">2026-08-07</div>
            </div>
          </div>
          <div className="mt-2.5 rounded bg-emerald-700 py-1.5 text-center text-[11px] font-semibold text-white">
            Save Investment
          </div>
        </div>
      );

    default:
      return (
        <div className="flex flex-col justify-between p-3.5 text-xs">
          <div className="mb-2 flex items-center justify-between rounded bg-blue-700 px-2.5 py-1.5 font-semibold text-white">
            <span>Payment for Investment</span>
            <span className="font-mono-tabular">ID #4</span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono-tabular text-[11px]">
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Principal</div>
              <div className="font-semibold text-slate-900">Rs. 500.00</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Interest Accrued</div>
              <div className="font-semibold text-slate-900">Rs. 0.16 (12%)</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Net Interest Due</div>
              <div className="font-semibold text-slate-900">Rs. 0.16</div>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 px-2 py-1.5">
              <div className="text-[10px] text-slate-400">Remaining</div>
              <div className="font-semibold text-slate-900">Rs. 500.00</div>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded bg-emerald-700 py-1.5 text-center text-[11px] font-semibold text-white">
              Pay Interest
            </div>
            <div className="rounded bg-blue-700 py-1.5 text-center text-[11px] font-semibold text-white">
              Pay Principal
            </div>
          </div>
        </div>
      );
  }
}

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-700">Platform Previews</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Gallery
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Inspect live workflows across Aman AI dashboards, member onboarding, Nepali calendar
            deposits, loan investments, and payment settlement.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              aria-label={`Inspect ${item.title}: ${item.alt}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors duration-150 hover:border-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <div className="w-full border-b border-slate-200 bg-slate-50">
                <GalleryPreviewVisual id={item.id} />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500">{item.category}</span>
                    <Maximize2
                      className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-blue-700"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{item.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-xs font-medium text-slate-500">{selectedItem.category}</p>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-lg font-bold text-slate-950"
                >
                  {selectedItem.title} — {selectedItem.alt}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setSelectedItem(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-slate-50 p-6">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <GalleryPreviewVisual id={selectedItem.id} />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {selectedItem.caption}
              </p>
            </div>

            <div className="flex justify-end border-t border-slate-200 px-6 py-3.5">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex min-h-10 items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
