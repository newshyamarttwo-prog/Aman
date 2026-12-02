import { FormEvent, useEffect, useState } from 'react';
import { ArrowUp, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_DETAILS, SITE_BRAND } from '../data/siteContent';
import { validateContactForm } from '../utils/banking';

interface ContactAndFooterProps {
  onOpenPortfolio: () => void;
}

export function ContactAndFooter({ onOpenPortfolio }: ContactAndFooterProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', mobile: '', address: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <section id="contact" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700">Get in Touch</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Contact Us
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Reach out for cooperative onboarding, group account inquiries, or technical support.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7">
              {submitted && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Thank you for contacting us!</p>
                    <p className="mt-0.5 text-emerald-800">
                      Your message for {SITE_BRAND.name} has been recorded. You can also reach us
                      directly at {CONTACT_DETAILS.email}.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-700">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Email Id"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-mobile"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="contact-mobile"
                      name="mobile"
                      type="text"
                      placeholder="Mobile Number"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-rose-700">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-address"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Address
                    </label>
                    <input
                      id="contact-address"
                      name="address"
                      type="text"
                      placeholder="Address"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-rose-700">{errors.address}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Type your message here."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-700">{errors.message}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-10 items-center rounded-lg bg-blue-700 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Details Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Contact Details
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Direct community support &amp; administrative desk
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
                    <dt className="w-32 shrink-0 font-medium text-slate-500">Name</dt>
                    <dd className="font-semibold text-slate-900">{CONTACT_DETAILS.name}</dd>
                  </div>

                  <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
                    <dt className="flex w-32 shrink-0 items-center gap-1.5 font-medium text-slate-500">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Contact Number</span>
                    </dt>
                    <dd>
                      <a
                        href={CONTACT_DETAILS.phoneHref}
                        className="font-mono-tabular font-medium text-blue-700 hover:underline"
                      >
                        {CONTACT_DETAILS.phoneDisplay}
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
                    <dt className="flex w-32 shrink-0 items-center gap-1.5 font-medium text-slate-500">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd>
                      <a
                        href={CONTACT_DETAILS.emailHref}
                        className="font-medium text-blue-700 hover:underline break-all"
                      >
                        {CONTACT_DETAILS.email}
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-start gap-3 border-b border-slate-100 pb-3.5">
                    <dt className="flex w-32 shrink-0 items-center gap-1.5 font-medium text-slate-500">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </dt>
                    <dd>
                      <a
                        href={CONTACT_DETAILS.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-blue-700 hover:underline"
                      >
                        Chat on WhatsApp
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-start gap-3">
                    <dt className="flex w-32 shrink-0 items-center gap-1.5 font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Address</span>
                    </dt>
                    <dd className="font-medium text-slate-900">{CONTACT_DETAILS.address}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <h4 className="font-display text-sm font-bold text-slate-950">
                  Connect with us
                </h4>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  {CONTACT_DETAILS.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 transition-colors hover:border-blue-700 hover:text-blue-700"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-slate-900">{SITE_BRAND.name}</span>
            <span aria-hidden="true">·</span>
            <span>Community Cooperative Banking</span>
          </div>

          <div>
            <span>Design by </span>
            <button
              type="button"
              onClick={onOpenPortfolio}
              className="font-semibold text-slate-900 underline-offset-4 hover:text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              {CONTACT_DETAILS.name}
            </button>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-900 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:border-blue-700 hover:text-blue-700"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
