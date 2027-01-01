import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import {
  BRAND_NAME,
  CONTACT_CHANNELS,
  CONTACT_EMAIL,
  SERVICE_OPTIONS,
  WHATSAPP_DEFAULT_URL,
  WHATSAPP_DISPLAY,
} from '../data/content';
import Magnet from './reactbits/Magnet';
import ClickSpark from './reactbits/ClickSpark';

interface ContactProps {
  preselectedService?: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  service: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  details?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'error'; message: string }
  | { status: 'unconfigured' };

const INITIAL_VALUES: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  businessName: '',
  service: '',
  details: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{8,18}$/;
const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() ?? '';

export function Contact({ preselectedService }: ContactProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => ({ ...prev, service: preselectedService }));
    setErrors((prev) => ({ ...prev, service: undefined }));
  }, [preselectedService]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (data.phone.trim() && !PHONE_PATTERN.test(data.phone.trim())) {
      next.phone = 'Enter a valid phone or WhatsApp number.';
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) next.email = 'Enter a valid email address.';
    if (!data.service) next.service = 'Select a service category.';
    if (data.details.trim().length < 12) next.details = 'Share at least 12 characters about your goal.';
    return next;
  };

  const buildInquiryText = (data: FormValues) =>
    [
      `Enquiry for ${BRAND_NAME}`,
      `Name: ${data.fullName.trim()}`,
      `Phone / WhatsApp: ${data.phone.trim() || 'Not provided'}`,
      `Email: ${data.email.trim()}`,
      `Business: ${data.businessName.trim() || 'Not specified'}`,
      `Service: ${data.service}`,
      '',
      data.details.trim(),
    ].join('\n');

  const buildMailtoHref = (data: FormValues) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Proposal Request — ${data.service}`,
    )}&body=${encodeURIComponent(buildInquiryText(data))}`;

  const buildWhatsAppHref = (data: FormValues) =>
    `https://wa.me/?text=${encodeURIComponent(buildInquiryText(data))}`;

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitState.status !== 'idle') setSubmitState({ status: 'idle' });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({ status: 'idle' });
      return;
    }

    if (!FORM_ENDPOINT) {
      setSubmitState({ status: 'unconfigured' });
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          businessName: values.businessName.trim(),
          service: values.service,
          details: values.details.trim(),
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitState({ status: 'sent', message: 'Proposal request sent successfully.' });
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Could not submit right now. Send via WhatsApp or email below.',
      });
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryText(values));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full rounded-lg border border-bp-dark bg-bp-black/60 px-3.5 py-2.5 text-[15px] text-bp-white placeholder:text-bp-muted transition-colors duration-200 focus:border-bp-coral-soft focus:outline-none';

  return (
    <section
      id="contact"
      className="on-dark bg-bp-black text-bp-white py-20 md:py-28 border-t border-bp-dark"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Container — Heading, WhatsApp & Direct Channels */}
          <div className="lg:col-span-5 bp-card-dark p-7 md:p-9 space-y-8">
            <div>
              <h2 className="font-display-tight text-[clamp(2rem,3.8vw,3.1rem)] font-bold uppercase text-bp-white">
                Get your custom proposal.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-bp-light">
                Share your goals and we&apos;ll send a tailored plan.
              </p>
            </div>

            <div className="rounded-xl border border-bp-teal-soft/50 bg-bp-black/50 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold text-bp-teal-soft">
                    Quick WhatsApp chat
                  </p>
                  <p className="mt-1 text-[13px] text-bp-light">
                    {WHATSAPP_DISPLAY} (placeholder)
                  </p>
                </div>
                <MessageCircle className="h-5 w-5 shrink-0 text-bp-teal-soft" strokeWidth={1.75} aria-hidden="true" />
              </div>

              <Magnet padding={24} magnetStrength={4} maxOffset={8}>
                <ClickSpark
                  sparkColor={['#2DD4BF', '#FBBF24', '#FFFDF9']}
                  sparkSize={8}
                  sparkRadius={18}
                  sparkCount={7}
                  duration={340}
                >
                  <a
                    href={WHATSAPP_DEFAULT_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="bp-btn inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-bp-teal px-5 text-[13px] font-semibold text-bp-white hover:bg-bp-white hover:text-bp-black"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </ClickSpark>
              </Magnet>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-bp-dark">
              {CONTACT_CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group rounded-lg border border-bp-dark bg-bp-black/40 p-3.5 transition-colors hover:border-bp-amber-soft"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-medium text-bp-amber-soft">
                      {channel.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-bp-muted group-hover:text-bp-amber-soft" aria-hidden="true" />
                  </div>
                  <span className="mt-1 block truncate text-[13px] text-bp-white">
                    {channel.value}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Container — Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bp-card-dark p-7 md:p-9 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="inquiry-name" className="block text-[13px] font-medium text-bp-light">
                  Full name *
                </label>
                <input
                  id="inquiry-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-name' : undefined}
                  placeholder="Your name…"
                  className={inputBase}
                />
                {errors.fullName && (
                  <p id="error-name" role="alert" className="text-[12px] text-bp-coral-soft">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inquiry-phone" className="block text-[13px] font-medium text-bp-light">
                  Phone or WhatsApp
                </label>
                <input
                  id="inquiry-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  placeholder="+91 98XXX XXXXX…"
                  className={inputBase}
                />
                {errors.phone && (
                  <p id="error-phone" role="alert" className="text-[12px] text-bp-coral-soft">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label htmlFor="inquiry-email" className="block text-[13px] font-medium text-bp-light">
                  Email address *
                </label>
                <input
                  id="inquiry-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="you@yourbusiness.com…"
                  className={inputBase}
                />
                {errors.email && (
                  <p id="error-email" role="alert" className="text-[12px] text-bp-coral-soft">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="inquiry-company" className="block text-[13px] font-medium text-bp-light">
                  Business name
                </label>
                <input
                  id="inquiry-company"
                  name="businessName"
                  type="text"
                  autoComplete="organization"
                  value={values.businessName}
                  onChange={(e) => handleFieldChange('businessName', e.target.value)}
                  placeholder="Optional…"
                  className={inputBase}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inquiry-service" className="block text-[13px] font-medium text-bp-light">
                Service required *
              </label>
              <select
                id="inquiry-service"
                name="service"
                value={values.service}
                onChange={(e) => handleFieldChange('service', e.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'error-service' : undefined}
                className={`${inputBase} cursor-pointer bg-bp-black`}
              >
                <option value="" className="bg-bp-black text-bp-light">
                  Select a service…
                </option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-bp-black text-bp-white">
                    {option}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p id="error-service" role="alert" className="text-[12px] text-bp-coral-soft">
                  {errors.service}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inquiry-details" className="block text-[13px] font-medium text-bp-light">
                Project details *
              </label>
              <textarea
                id="inquiry-details"
                name="details"
                rows={4}
                value={values.details}
                onChange={(e) => handleFieldChange('details', e.target.value)}
                aria-invalid={Boolean(errors.details)}
                aria-describedby={errors.details ? 'error-details' : undefined}
                placeholder="Tell us your goals and timeline…"
                className={`${inputBase} resize-y min-h-[104px]`}
              />
              {errors.details && (
                <p id="error-details" role="alert" className="text-[12px] text-bp-coral-soft">
                  {errors.details}
                </p>
              )}
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Magnet padding={24} magnetStrength={4} maxOffset={8}>
                <ClickSpark
                  sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']}
                  sparkSize={9}
                  sparkRadius={22}
                  sparkCount={8}
                  duration={360}
                >
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="bp-btn inline-flex h-12 items-center justify-center rounded-lg bg-bp-coral px-8 text-[14px] font-semibold text-bp-white hover:bg-bp-white hover:text-bp-black disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {submitState.status === 'submitting' ? 'Sending…' : 'Request proposal'}
                  </button>
                </ClickSpark>
              </Magnet>

              <span className="text-[12px] text-bp-muted">
                {FORM_ENDPOINT ? 'Endpoint connected' : 'Direct form endpoint unset'}
              </span>
            </div>

            <div aria-live="polite" className="empty:hidden">
              {submitState.status === 'sent' && (
                <div role="status" className="rounded-xl border border-bp-teal-soft bg-bp-black p-4 text-[14px] text-bp-white">
                  {submitState.message}
                </div>
              )}

              {submitState.status === 'error' && (
                <div role="alert" className="rounded-xl border border-bp-coral-soft bg-bp-black p-4 space-y-3 text-[14px] text-bp-white">
                  <p>{submitState.message}</p>
                  <div className="flex flex-wrap gap-4 text-[13px]">
                    <a
                      href={buildWhatsAppHref(values)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-bp-teal-soft underline underline-offset-4"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      WhatsApp
                    </a>
                    <a
                      href={buildMailtoHref(values)}
                      className="inline-flex items-center gap-1.5 text-bp-white underline underline-offset-4"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Email
                    </a>
                  </div>
                </div>
              )}

              {submitState.status === 'unconfigured' && (
                <div role="status" className="rounded-xl border border-bp-amber-soft/60 bg-bp-black p-4 space-y-3 text-[13px] text-bp-light">
                  <p className="text-bp-white font-medium">
                    Form backend not connected yet (set <code className="font-numeric text-bp-amber-soft">VITE_CONTACT_FORM_ENDPOINT</code>). Send your validated brief below:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildWhatsAppHref(values)}
                      target="_blank"
                      rel="noreferrer"
                      className="bp-btn inline-flex h-9 items-center gap-1.5 rounded-lg bg-bp-teal px-3.5 text-[12px] font-semibold text-bp-white hover:bg-bp-white hover:text-bp-black"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      WhatsApp
                    </a>
                    <a
                      href={buildMailtoHref(values)}
                      className="bp-btn inline-flex h-9 items-center gap-1.5 rounded-lg bg-bp-white px-3.5 text-[12px] font-semibold text-bp-black hover:bg-bp-offwhite"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Email draft
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="bp-btn inline-flex h-9 items-center gap-1.5 rounded-lg border border-bp-dark px-3.5 text-[12px] font-medium text-bp-white hover:border-bp-amber-soft cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy brief
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
