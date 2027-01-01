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

  // Smoothly pre-select the service when triggered from the Services section
  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => ({ ...prev, service: preselectedService }));
    setErrors((prev) => ({ ...prev, service: undefined }));
  }, [preselectedService]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};

    if (data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }

    if (data.phone.trim() && !PHONE_PATTERN.test(data.phone.trim())) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (!EMAIL_PATTERN.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (!data.service) {
      next.service = 'Please select what you need help with.';
    }

    if (data.details.trim().length < 12) {
      next.details = 'Please share a short summary of your requirement (at least 12 characters).';
    }

    return next;
  };

  const buildInquiryText = (data: FormValues) =>
    [
      `Enquiry for ${BRAND_NAME}`,
      `Name: ${data.fullName.trim()}`,
      `Phone / WhatsApp: ${data.phone.trim() || 'Not provided'}`,
      `Email: ${data.email.trim()}`,
      `Business / Brand: ${data.businessName.trim() || 'Not specified'}`,
      `Service Needed: ${data.service}`,
      '',
      'Requirement Details:',
      data.details.trim(),
    ].join('\n');

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(
      `Custom Proposal Request — ${data.service} (${data.businessName.trim() || data.fullName.trim()})`,
    );
    const body = encodeURIComponent(buildInquiryText(data));
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (data: FormValues) => {
    const message = encodeURIComponent(buildInquiryText(data));
    return `https://wa.me/?text=${message}`;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
    }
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
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          businessName: values.businessName.trim(),
          service: values.service,
          details: values.details.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission returned HTTP ${response.status}`);
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitState({
        status: 'sent',
        message: 'Your proposal request was submitted successfully.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not submit the form right now. Please send your enquiry via WhatsApp or email below.',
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
    'w-full bg-transparent border-b border-bp-dark py-3 text-[15px] text-bp-white placeholder:text-bp-muted transition-colors duration-200 focus:border-bp-coral-soft focus:outline-none rounded-none';

  return (
    <section
      id="contact"
      className="on-dark bg-bp-black text-bp-white py-24 md:py-32 lg:py-36 border-t border-bp-dark"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-14">
          {/* Left column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <h2 className="font-display-tight text-[clamp(2.35rem,4.7vw,4.25rem)] font-bold uppercase text-bp-white">
                Let&apos;s build your brand&apos;s next chapter.
              </h2>

              <p className="mt-7 max-w-[44ch] text-[16px] md:text-[18px] leading-[1.62] text-bp-light">
                Tell us about your business, and our team will prepare a tailored proposal covering
                the digital marketing, website or app development, branding and growth solutions
                that fit your objectives.
              </p>

              {/* Prominent WhatsApp Enquiry Callout */}
              <div className="mt-9 border border-bp-teal-soft/50 bg-bp-charcoal p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-bp-teal-soft">
                      Quick Enquiry on WhatsApp
                    </p>
                    <p className="mt-1.5 text-[15px] text-bp-light">
                      Prefer a direct conversation? Send your requirement on WhatsApp (
                      {WHATSAPP_DISPLAY} placeholder).
                    </p>
                  </div>
                  <MessageCircle className="h-5 w-5 shrink-0 text-bp-teal-soft" strokeWidth={1.75} />
                </div>

                <Magnet padding={28} magnetStrength={4} maxOffset={10}>
                  <ClickSpark sparkColor={['#2DD4BF', '#FBBF24', '#FFFDF9']} sparkSize={8} sparkRadius={18} sparkCount={7} duration={340}>
                    <a
                      href={WHATSAPP_DEFAULT_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="bp-btn inline-flex h-11 items-center justify-center gap-2.5 bg-bp-teal px-6 text-[13px] font-semibold text-bp-white hover:bg-bp-white hover:text-bp-black"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={2} />
                      Chat on WhatsApp
                    </a>
                  </ClickSpark>
                </Magnet>
              </div>
            </div>

            {/* Direct placeholder contact channels */}
            <div className="border-t border-bp-dark pt-7">
              <p className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-bp-muted mb-4">
                Direct channels (replace placeholder details)
              </p>
              <ul className="divide-y divide-bp-dark border-t border-b border-bp-dark">
                {CONTACT_CHANNELS.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 py-3.5 text-left transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="block font-editorial-mono text-[10px] uppercase tracking-[0.12em] text-bp-amber-soft">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[15px] text-bp-white">
                          {channel.value}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-bp-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bp-amber-soft"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column — Enquiry form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-bp-dark bg-bp-charcoal/55 p-6 sm:p-10 md:p-12 space-y-6"
            >
              <div className="pb-2 border-b border-bp-dark flex items-center justify-between gap-4">
                <p className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-bp-coral-soft">
                  Request Your Custom Proposal
                </p>
                {values.service && (
                  <span className="hidden sm:inline font-editorial-mono text-[10px] uppercase tracking-[0.1em] text-bp-muted truncate max-w-[200px]">
                    Selected: {values.service}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[13px] font-medium text-bp-light"
                  >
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
                    placeholder="Your name"
                    className={inputBase}
                  />
                  {errors.fullName && (
                    <p id="error-name" role="alert" className="text-[12px] text-bp-coral-soft">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-[13px] font-medium text-bp-light"
                  >
                    Phone or WhatsApp number
                  </label>
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    placeholder="+91 98XXX XXXXX"
                    className={inputBase}
                  />
                  {errors.phone && (
                    <p id="error-phone" role="alert" className="text-[12px] text-bp-coral-soft">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-email"
                    className="block text-[13px] font-medium text-bp-light"
                  >
                    Email address *
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@yourbusiness.com"
                    className={inputBase}
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="text-[12px] text-bp-coral-soft">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-company"
                    className="block text-[13px] font-medium text-bp-light"
                  >
                    Business or brand name
                  </label>
                  <input
                    id="inquiry-company"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    value={values.businessName}
                    onChange={(e) => handleFieldChange('businessName', e.target.value)}
                    placeholder="Optional"
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="inquiry-service"
                  className="block text-[13px] font-medium text-bp-light"
                >
                  Service category required *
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
                    Select a service category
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

              <div className="space-y-2">
                <label
                  htmlFor="inquiry-details"
                  className="block text-[13px] font-medium text-bp-light"
                >
                  Tell us about your requirement *
                </label>
                <textarea
                  id="inquiry-details"
                  name="details"
                  rows={4}
                  value={values.details}
                  onChange={(e) => handleFieldChange('details', e.target.value)}
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? 'error-details' : undefined}
                  placeholder="Share your industry, goals, required services (digital marketing, website/app development, branding, SEO, influencer marketing) and preferred timeline."
                  className={`${inputBase} resize-y min-h-[110px]`}
                />
                {errors.details && (
                  <p id="error-details" role="alert" className="text-[12px] text-bp-coral-soft">
                    {errors.details}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Magnet padding={28} magnetStrength={4} maxOffset={10}>
                  <ClickSpark sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']} sparkSize={9} sparkRadius={22} sparkCount={8} duration={360}>
                    <button
                      type="submit"
                      disabled={submitState.status === 'submitting'}
                      className="bp-btn inline-flex h-12 items-center justify-center bg-bp-coral px-8 text-[14px] font-semibold text-bp-white hover:bg-bp-white hover:text-bp-black disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {submitState.status === 'submitting'
                        ? 'Sending...'
                        : 'Get your custom proposal'}
                    </button>
                  </ClickSpark>
                </Magnet>

                <span className="font-editorial-mono text-[11px] text-bp-muted">
                  {FORM_ENDPOINT
                    ? 'Connected to live submission endpoint'
                    : 'Form endpoint not yet configured'}
                </span>
              </div>

              {submitState.status === 'sent' && (
                <div
                  role="status"
                  className="border border-bp-teal-soft bg-bp-black p-5 text-[14px] leading-[1.6] text-bp-white"
                >
                  {submitState.message}
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="border border-bp-light bg-bp-black p-5 space-y-3 text-[14px] leading-[1.6] text-bp-white"
                >
                  <p>{submitState.message}</p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={buildWhatsAppHref(values)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-editorial-mono text-[11px] uppercase tracking-[0.1em] text-bp-teal-soft underline underline-offset-4"
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Send on WhatsApp
                    </a>
                    <a
                      href={buildMailtoHref(values)}
                      className="inline-flex items-center gap-2 font-editorial-mono text-[11px] uppercase tracking-[0.1em] underline underline-offset-4"
                    >
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Send via email
                    </a>
                  </div>
                </div>
              )}

              {submitState.status === 'unconfigured' && (
                <div
                  role="status"
                  className="border border-bp-amber-soft/60 bg-bp-black p-5 space-y-4 text-[14px] leading-[1.6] text-bp-light"
                >
                  <p className="text-bp-white font-medium">
                    Your details are validated, but no form backend is connected yet.
                  </p>
                  <p>
                    Set{' '}
                    <code className="font-editorial-mono text-[12px] text-bp-amber-soft">
                      VITE_CONTACT_FORM_ENDPOINT
                    </code>{' '}
                    to enable direct submission. No message was sent from this form—use WhatsApp,
                    email draft, or copy below.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={buildWhatsAppHref(values)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center gap-2 bg-bp-teal px-4 font-editorial-mono text-[11px] font-medium uppercase tracking-[0.08em] text-bp-white hover:bg-bp-white hover:text-bp-black transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Send on WhatsApp
                    </a>
                    <a
                      href={buildMailtoHref(values)}
                      className="inline-flex h-10 items-center gap-2 bg-bp-white px-4 font-editorial-mono text-[11px] font-medium uppercase tracking-[0.08em] text-bp-black hover:bg-bp-offwhite transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Email Draft
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex h-10 items-center gap-2 border border-bp-light px-4 font-editorial-mono text-[11px] uppercase tracking-[0.08em] text-bp-white hover:border-bp-blue-soft transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                          Copy Brief
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
