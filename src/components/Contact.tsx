import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useLanguage } from '../Context/LanguageContext';
import type { ServiceCategoryId } from '../types/portfolio';

const CONTACT_LINKS = {
  upwork: 'https://www.upwork.com',
  workana: 'https://www.workana.com',
  linkedin: 'https://www.linkedin.com',
};

export function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState<{
    name: string;
    email: string;
    projectType: ServiceCategoryId;
    notes: string;
  }>({
    name: '',
    email: '',
    projectType: t.contact.projectTypes[0].value,
    notes: '',
  });

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      projectType: prev.projectType || t.contact.projectTypes[0].value,
    }));
  }, [t]);

  const selectedLabel =
    t.contact.projectTypes.find((item) => item.value === form.projectType)?.label ??
    t.contact.projectTypes[0].label;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contacto" className="border-t border-neutral-200 py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="text-xs sm:text-sm text-neutral-500">{t.contact.label}</span>
            <h2 className="mt-3 text-2xl font-normal tracking-tight text-neutral-950 sm:text-3xl">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-sm font-light leading-relaxed text-neutral-600">
              {t.contact.subtitle}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-neutral-500">
              {t.contact.billingSummary}
            </p>

            <div className="mt-6 flex flex-wrap gap-5 text-sm sm:mt-8">
              <a
                href={CONTACT_LINKS.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
              >
                Upwork <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT_LINKS.workana}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
              >
                Workana <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 text-neutral-600 hover:text-neutral-950"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {sent ? (
              <div className="border border-neutral-200 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-sm font-medium text-neutral-950">
                  <Check className="h-4 w-4" />
                  {t.contact.sentTitle}
                </div>
                <p className="mt-2 text-sm font-light text-neutral-600">
                  {t.contact.sentBody(form.name, selectedLabel)}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 inline-flex min-h-[40px] items-center text-xs underline underline-offset-4 text-neutral-700 hover:text-neutral-950 cursor-pointer"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="block text-xs text-neutral-500 mb-1.5">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      placeholder={t.contact.namePlaceholder}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-neutral-950 placeholder-neutral-400 focus:border-neutral-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-500 mb-1.5">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={120}
                      placeholder={t.contact.emailPlaceholder}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-neutral-950 placeholder-neutral-400 focus:border-neutral-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-500 mb-1.5">
                    {t.contact.typeLabel}
                  </label>
                  <select
                    value={form.projectType}
                    onChange={(e) =>
                      setForm({ ...form, projectType: e.target.value as ServiceCategoryId })
                    }
                    className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
                  >
                    {t.contact.projectTypes.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-neutral-500 mb-1.5">
                    {t.contact.notesLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    maxLength={1500}
                    placeholder={t.contact.notesPlaceholder}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-neutral-950 placeholder-neutral-400 focus:border-neutral-950 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  {t.contact.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
