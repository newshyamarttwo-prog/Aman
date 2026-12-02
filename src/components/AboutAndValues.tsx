import { Check } from 'lucide-react';
import { ABOUT_CONTENT, CORE_VALUES, VISION_MISSION } from '../data/siteContent';

export function AboutAndValues() {
  return (
    <>
      {/* About Us */}
      <section id="about" className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
                <img
                  src="/src/assets/images/about_community_growth_1796200144964.jpg"
                  alt="Aman AI community members reviewing cooperative finances together"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium text-blue-700">Cooperative Initiative</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                {ABOUT_CONTENT.heading}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-slate-200 pt-6">
                <h3 className="font-display text-base font-bold text-slate-950">
                  {ABOUT_CONTENT.differentiatorsTitle}
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ABOUT_CONTENT.differentiators.map((diff) => (
                    <li
                      key={diff.label}
                      className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="text-sm leading-snug text-slate-600">
                        <span className="font-semibold text-slate-950">{diff.label}:</span>{' '}
                        {diff.detail}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-700">
                {ABOUT_CONTENT.closing}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        id="vision-mission"
        className="border-b border-slate-200 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700">Purpose &amp; Direction</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              {VISION_MISSION.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-xs font-medium text-slate-500">01 · Long-Term Outlook</p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                {VISION_MISSION.vision.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {VISION_MISSION.vision.text}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-xs font-medium text-slate-500">02 · Everyday Commitment</p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                {VISION_MISSION.mission.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {VISION_MISSION.mission.text}
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div id="core-values" className="mt-16 border-t border-slate-200 pt-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-700">Guiding Principles</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950">
                Our Core Values
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <span className="font-mono-tabular text-xs font-semibold text-blue-700">
                    {val.index}.
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-950">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
