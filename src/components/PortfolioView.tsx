import { ArrowLeft, Check, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/siteContent';

interface PortfolioViewProps {
  onBackToHome: () => void;
}

export function PortfolioView({ onBackToHome }: PortfolioViewProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-700 font-display text-sm font-bold text-white">
            {PORTFOLIO_DATA.initials}
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-slate-950">
              {PORTFOLIO_DATA.fullName}
            </h1>
            <p className="text-sm text-slate-600">{PORTFOLIO_DATA.role}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Aman AI</span>
        </button>
      </div>

      {/* Hero Summary */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-blue-700">{PORTFOLIO_DATA.status}</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950">
              Hi, I&apos;m {PORTFOLIO_DATA.fullName}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {PORTFOLIO_DATA.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
              {PORTFOLIO_DATA.phones.map((ph) => (
                <span key={ph} className="inline-flex items-center gap-1.5 font-mono-tabular">
                  <Phone className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                  {ph}
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                {PORTFOLIO_DATA.shortLocation}
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
            <p className="text-xs font-medium text-slate-500">Verified Profile</p>
            <p className="mt-1 font-display text-lg font-bold text-slate-950">
              {PORTFOLIO_DATA.fullName}
            </p>
            <p className="mt-1 text-sm text-slate-600">{PORTFOLIO_DATA.role}</p>
            <p className="mt-2 text-sm text-slate-600">
              {PORTFOLIO_DATA.shortLocation} · {PORTFOLIO_DATA.email}
            </p>
          </div>
        </div>
      </section>

      {/* Career Objective & Personal Details */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-950">Career Objective</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {PORTFOLIO_DATA.careerObjective}
          </p>
          <h3 className="mt-6 font-display text-sm font-bold text-slate-950">Key Strengths</h3>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-700">
            {PORTFOLIO_DATA.keyStrengths.map((s, idx) => (
              <span key={s}>
                {s}
                {idx < PORTFOLIO_DATA.keyStrengths.length - 1 ? ' ·' : ''}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-slate-950">Personal Profile</h2>
          <dl className="mt-4 divide-y divide-slate-100 text-sm">
            {PORTFOLIO_DATA.personalProfile.map((item) => (
              <div key={item.label} className="flex justify-between gap-4 py-2">
                <dt className="text-slate-500">{item.label}</dt>
                <dd className="text-right font-semibold text-slate-900">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Skills & Qualifications */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-950">Web Technologies</h2>
          <div className="mt-4 space-y-4">
            {PORTFOLIO_DATA.webSkills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-800">{skill.name}</span>
                  <span className="font-mono-tabular text-xs font-semibold text-blue-700">
                    {skill.level}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-700"
                    style={{ width: `${skill.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-950">Other Qualifications</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {PORTFOLIO_DATA.otherQualifications.map((q) => (
              <li key={q.title} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">{q.title}</p>
                  <p className="text-xs text-slate-500">{q.subtitle}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-950">
            Personal Traits &amp; Strengths
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            {PORTFOLIO_DATA.personalTraits.join(' · ')}
          </p>
        </div>
      </section>

      {/* Work Experience & Academics */}
      <section className="mt-8 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-blue-700">Professional Experience</p>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
                {PORTFOLIO_DATA.experience.role} — {PORTFOLIO_DATA.experience.company}
              </h2>
            </div>
            <span className="font-mono-tabular text-sm font-semibold text-slate-600">
              {PORTFOLIO_DATA.experience.duration}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {PORTFOLIO_DATA.experience.description}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">
              Area of Interest:{' '}
              <strong className="text-slate-900">
                {PORTFOLIO_DATA.experience.areaOfInterest}
              </strong>
            </span>
            {PORTFOLIO_DATA.experience.url && (
              <a
                href={PORTFOLIO_DATA.experience.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline"
              >
                <span>Website</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="font-display text-lg font-bold text-slate-950">
              Academic Qualifications
            </h2>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-6 py-3">Year</th>
                <th className="px-6 py-3">Qualification</th>
                <th className="px-6 py-3">Institution</th>
                <th className="px-6 py-3">University / Board</th>
                <th className="px-6 py-3">Percentage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PORTFOLIO_DATA.academics.map((row) => (
                <tr key={row.year}>
                  <td className="px-6 py-3.5 font-mono-tabular font-semibold text-slate-900">
                    {row.year}
                  </td>
                  <td className="px-6 py-3.5 font-medium text-slate-900">
                    {row.qualification}
                  </td>
                  <td className="px-6 py-3.5 text-slate-600">{row.institution}</td>
                  <td className="px-6 py-3.5 text-slate-600">{row.board}</td>
                  <td className="px-6 py-3.5 font-mono-tabular font-semibold text-blue-700">
                    {row.percentage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lifestyle & Contact Footer */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-950">
            Extra-Curricular &amp; Hobbies
          </h2>
          <p className="mt-3 text-sm font-semibold text-slate-800">Extra-Curricular Activities</p>
          <p className="mt-1 text-sm text-slate-600">
            {PORTFOLIO_DATA.extraCurricular.join(' · ')}
          </p>
          <p className="mt-4 text-sm font-semibold text-slate-800">Hobbies &amp; Interests</p>
          <p className="mt-1 text-sm text-slate-600">{PORTFOLIO_DATA.hobbies.join(' · ')}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-slate-950">Contact Information</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <a href={`mailto:${PORTFOLIO_DATA.email}`} className="text-blue-700 hover:underline">
                {PORTFOLIO_DATA.email}
              </a>
            </p>
            <p className="flex items-center gap-2 font-mono-tabular">
              <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>{PORTFOLIO_DATA.phones.join(' / ')}</span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>{PORTFOLIO_DATA.location}</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
