import { useEffect, useRef, useState } from 'react';
import { Lang, TRANSLATIONS } from '../data/tamData';

interface ContactPageProps {
  lang: Lang;
  initialProjectType?: string;
}

interface FormErrors {
  name?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  message?: boolean;
}

export function ContactPage({ lang, initialProjectType = '' }: ContactPageProps) {
  const t = TRANSLATIONS[lang].contact;

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(initialProjectType);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    projectTypeValue: string;
  } | null>(null);

  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialProjectType) {
      setProjectType(initialProjectType);
    }
  }, [initialProjectType]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {
      name: !name.trim(),
      email: !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      phone: !phone.trim(),
      type: !projectType,
      message: !message.trim(),
    };

    setErrors(nextErrors);

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      return;
    }

    setSubmittedInfo({
      name: name.trim(),
      projectTypeValue: projectType,
    });
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setProjectType('');
    setMessage('');
    setErrors({});

    requestAnimationFrame(() => {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const submittedTypeLabel = submittedInfo
    ? t.projectTypeOptions.find((o) => o.value === submittedInfo.projectTypeValue)?.label ??
      submittedInfo.projectTypeValue
    : '';

  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-secondary text-on-secondary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
              {t.headerEyebrow}
            </span>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-secondary max-w-3xl text-balance">
            {t.headerTitle}
          </h1>
          <p className="font-body text-body-lg text-outline-variant max-w-2xl">
            {t.headerSubtitle}
          </p>
        </div>
      </section>

      {/* FORM + CONTACT INFO */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-xs p-8 md:p-10">
            <h2 className="font-headline text-headline-sm text-on-surface mb-2">
              {t.formTitle}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mb-8">
              {t.formRequiredNote}
            </p>

            {/* Success State */}
            {submittedInfo && (
              <div
                ref={successRef}
                role="status"
                className="bg-surface-container-low border border-success/40 p-6 rounded-xs mb-6"
              >
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-title-lg text-success shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-on-surface">{t.successTitle}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.successBodyPrefix}
                      {submittedInfo.name}
                      {t.successBodyMiddle}
                      {submittedTypeLabel}
                      {t.successBodySuffix}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.fields.nameLabel}
                  </span>
                  <input
                    id="field-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                    }}
                    placeholder={t.fields.namePlaceholder}
                    className="w-full bg-surface border border-outline-variant focus:border-secondary focus:ring-0 focus:outline-none rounded-xs px-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline"
                  />
                  {errors.name && (
                    <span className="font-body text-body-sm text-error" role="alert">
                      {t.fields.nameError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.fields.companyLabel}
                  </span>
                  <input
                    id="field-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.fields.companyPlaceholder}
                    className="w-full bg-surface border border-outline-variant focus:border-secondary focus:ring-0 focus:outline-none rounded-xs px-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.fields.emailLabel}
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-title-md text-outline absolute start-3.5 pointer-events-none"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <input
                      id="field-email"
                      type="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
                      }}
                      placeholder={t.fields.emailPlaceholder}
                      className="w-full bg-surface border border-outline-variant focus:border-secondary focus:ring-0 focus:outline-none rounded-xs ps-11 pe-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline"
                    />
                  </div>
                  {errors.email && (
                    <span className="font-body text-body-sm text-error" role="alert">
                      {t.fields.emailError}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    {t.fields.phoneLabel}
                  </span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-title-md text-outline absolute start-3.5 pointer-events-none"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <input
                      id="field-phone"
                      type="tel"
                      dir="ltr"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                      }}
                      placeholder={t.fields.phonePlaceholder}
                      className="w-full bg-surface border border-outline-variant focus:border-secondary focus:ring-0 focus:outline-none rounded-xs ps-11 pe-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline rtl:text-right"
                    />
                  </div>
                  {errors.phone && (
                    <span className="font-body text-body-sm text-error" role="alert">
                      {t.fields.phoneError}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t.fields.typeLabel}
                </span>
                <select
                  id="field-type"
                  required
                  value={projectType}
                  onChange={(e) => {
                    setProjectType(e.target.value);
                    if (errors.type) setErrors((prev) => ({ ...prev, type: false }));
                  }}
                  className="w-full bg-surface border border-outline-variant focus:border-secondary focus:ring-0 focus:outline-none rounded-xs px-4 py-3 font-body text-body-md text-on-surface"
                >
                  <option value="">{t.fields.typePlaceholder}</option>
                  {t.projectTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.type && (
                  <span className="font-body text-body-sm text-error" role="alert">
                    {t.fields.typeError}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  {t.fields.messageLabel}
                </span>
                <textarea
                  id="field-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: false }));
                  }}
                  placeholder={t.fields.messagePlaceholder}
                  className="w-full bg-surface border border-outline-variant focus:border-secondary focus:ring-0 focus:outline-none rounded-xs px-4 py-3 font-body text-body-md text-on-surface placeholder:text-outline"
                />
                {errors.message && (
                  <span className="font-body text-body-sm text-error" role="alert">
                    {t.fields.messageError}
                  </span>
                )}
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-8 py-3.5 rounded-xs font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t.submitButton}</span>
                  <span
                    className="material-symbols-outlined text-title-md rtl:rotate-180"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Contact Information */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-low border border-outline-variant rounded-xs p-8 flex flex-col gap-6">
              <h2 className="font-headline text-headline-sm text-on-surface">{t.infoTitle}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">{t.infoSubtitle}</p>

              <div className="flex flex-col gap-5 pt-2">
                <div className="flex items-start gap-4">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary-hover shrink-0"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">
                      {t.infoItems.addressLabel}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {t.infoItems.addressValue}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary-hover shrink-0"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">
                      {t.infoItems.phoneLabel}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {t.infoItems.phoneValue}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary-hover shrink-0"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">
                      {t.infoItems.emailLabel}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {t.infoItems.emailValue}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span
                    className="material-symbols-outlined text-title-lg text-primary-hover shrink-0"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">
                      {t.infoItems.hoursLabel}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {t.infoItems.hoursValue}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
