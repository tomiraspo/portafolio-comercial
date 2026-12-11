import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useLanguage } from '../Context/LanguageContext';
import type { ServiceCategoryId } from '../types/portfolio';

const WHATSAPP_URL =
  'https://wa.me/5493492656199?text=Hola%20Tom%C3%A1s%2C%20vi%20tu%20portafolio%20y%20quiero%20consultar%20por%20un%20proyecto.';

export function Contact() {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';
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

            <div className="mt-6 flex flex-wrap gap-3 text-sm sm:mt-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-emerald-600 px-5 py-2 font-medium text-white shadow-xs hover:bg-emerald-700 transition-colors"
              >
                {isEn ? 'Hire via WhatsApp' : 'Contratar por WhatsApp'}
                <ArrowUpRight className="h-4 w-4" />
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
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs text-neutral-600">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t.contact.namePlaceholder}
                      className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-600">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder={t.contact.emailPlaceholder}
                      className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-neutral-600">
                    {t.contact.projectTypes[0]?.label ? (isEn ? 'Project type' : 'Tipo de proyecto') : ''}
                  </label>
                  <select
                    value={form.projectType}
                    onChange={(e) =>
                      setForm({ ...form, projectType: e.target.value as ServiceCategoryId })
                    }
                    className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-900"
                  >
                    {t.contact.projectTypes.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-neutral-600">
                    {t.contact.notesLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder={t.contact.notesPlaceholder}
                    className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-900"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 transition-colors"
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
