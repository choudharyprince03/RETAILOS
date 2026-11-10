'use client';

import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { MOAR_EMAIL } from '@/data/retailos-data';

export type EnquiryKey = 'pilot' | 'walkthrough' | 'general';

export const ENQUIRY_TYPES: {
  key: EnquiryKey;
  label: string;
  desc: string;
}[] = [
  {
    key: 'pilot',
    label: 'Discuss a pilot',
    desc: 'Test one workflow on your SKUs in 4–8 weeks.',
  },
  {
    key: 'walkthrough',
    label: 'Request a walkthrough',
    desc: 'See RetailOS applied to your retail.',
  },
  {
    key: 'general',
    label: 'General enquiry',
    desc: 'Anything else you would like to ask.',
  },
];

/** Map the link's request type ("pilot", "walkthrough", anything else) to a form option. */
export function enquiryKeyFor(key?: string | null): EnquiryKey {
  return key === 'pilot' || key === 'walkthrough' ? key : 'general';
}

type FieldErrors = Partial<Record<'name' | 'email' | 'company', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: { name: string; email: string; company: string }): FieldErrors {
  const e: FieldErrors = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  if (!v.email.trim()) e.email = 'Enter your work email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.company.trim()) e.company = 'Enter your company.';
  return e;
}

interface ReachOutFormProps {
  initialKey?: EnquiryKey;
  /** Capability the visitor came from, if any. Sent with the enquiry. */
  interest?: string | null;
}

export default function ReachOutForm({
  initialKey = 'general',
  interest = null,
}: ReachOutFormProps) {
  const [topic, setTopic] = useState<string | null>(interest);
  const [typeKey, setTypeKey] = useState<EnquiryKey>(initialKey);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [sent, setSent] = useState<{
    name: string;
    email: string;
    type: string;
    topic: string | null;
  } | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const typeLabel = ENQUIRY_TYPES.find((t) => t.key === typeKey)!.label;
  const topicLabel = topic || 'MOAR RetailOS (End-to-End)';

  const checkField = (field: keyof FieldErrors) => {
    const next = validate({ name, email, company });
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFailed(null);

    const found = validate({ name, email, company });
    setErrors(found);
    const first = (['name', 'email', 'company'] as const).find((f) => found[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#reach-${first}`)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          interest: topicLabel,
          enquiryType: typeLabel,
          message,
          // Sending the form with the notice shown is the visitor's agreement.
          consent: true,
          honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setFailed(data.error || 'We could not send your enquiry just now.');
        return;
      }
      setSent({ name: name.trim(), email: email.trim(), type: typeLabel, topic });
    } catch {
      setFailed('We could not reach the server just now.');
    } finally {
      setSubmitting(false);
    }
  };

  /* ------------------------------------------------------------ success */
  if (sent) {
    return (
      <div className="swap-in text-center sm:py-6">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#ffc502]">
          <CheckCircle2 className="h-7 w-7 text-[#1a2953]" />
        </span>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--ink)]">
          Thank you, {sent.name.split(' ')[0]}.
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--sub)]">
          A MOAR retail specialist will read your enquiry and reply to{' '}
          <strong className="font-semibold text-[var(--ink)]">{sent.email}</strong>.
        </p>

        <dl className="mx-auto mt-7 max-w-sm divide-y divide-[var(--line-2)] border-y border-[var(--line-2)] text-left text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--mut)]">Topic</dt>
            <dd className="font-medium text-[var(--ink)]">{sent.type}</dd>
          </div>
          {sent.topic && (
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--mut)]">Regarding</dt>
              <dd className="font-medium text-[var(--ink)]">{sent.topic}</dd>
            </div>
          )}
        </dl>

        <button
          type="button"
          onClick={() => {
            setSent(null);
            setMessage('');
          }}
          className="link-draw mt-7 text-sm font-semibold text-[var(--accent-cyan)]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  /* ------------------------------------------------------------ form */
  const label = 'mb-1.5 block text-xs font-semibold text-[var(--ink)]';
  const err = 'mt-1.5 text-xs font-medium text-rose-600';

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="reachHoneypot">Do not fill this</label>
        <input
          id="reachHoneypot"
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* What they want: three visible choices */}
      <fieldset>
        <legend className={label}>What would you like to do?</legend>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {ENQUIRY_TYPES.map((t) => {
            const on = typeKey === t.key;
            return (
              <label
                key={t.key}
                className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#1756d7] ${
                  on
                    ? 'border-[#1756d7] bg-[#1756d7]/[0.06] shadow-[0_0_0_1px_#1756d7]'
                    : 'border-[var(--line-2)] hover:border-[var(--ink)]'
                }`}
              >
                <input
                  type="radio"
                  name="enquiry-type"
                  value={t.key}
                  checked={on}
                  onChange={() => setTypeKey(t.key)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`absolute right-3.5 top-3.5 h-3 w-3 rounded-full border-2 transition ${
                    on ? 'border-[#ffc502] bg-[#ffc502]' : 'border-[var(--line-2)]'
                  }`}
                />
                <span className="pr-5 font-display text-sm font-semibold text-[var(--ink)]">
                  {t.label}
                </span>
                <span className="mt-1.5 text-xs leading-snug text-[var(--sub)]">
                  {t.desc}
                </span>
              </label>
            );
          })}
        </div>

        {topic && (
          <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#ffc502]/25 py-1 pl-3 pr-1.5 text-xs font-medium text-[var(--ink)]">
            About: {topic}
            <button
              type="button"
              onClick={() => setTopic(null)}
              aria-label="Clear topic"
              className="flex h-5 w-5 items-center justify-center rounded-md hover:bg-[#ffc502]/50"
            >
              <X className="h-3 w-3" />
            </button>
          </p>
        )}
      </fieldset>

      {/* Details */}
      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor="reach-name" className={label}>
            Name
          </label>
          <input
            id="reach-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => checkField('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'reach-name-err' : undefined}
            className="moar-input"
          />
          {errors.name && (
            <p id="reach-name-err" className={err}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="reach-email" className={label}>
            Work email
          </label>
          <input
            id="reach-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => checkField('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'reach-email-err' : undefined}
            className="moar-input"
          />
          {errors.email && (
            <p id="reach-email-err" className={err}>
              {errors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reach-company" className={label}>
            Company
          </label>
          <input
            id="reach-company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            onBlur={() => checkField('company')}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? 'reach-company-err' : undefined}
            className="moar-input"
          />
          {errors.company && (
            <p id="reach-company-err" className={err}>
              {errors.company}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reach-message" className={label}>
            Message <span className="font-normal text-[var(--mut)]">(optional)</span>
          </label>
          <textarea
            id="reach-message"
            rows={4}
            placeholder="For example: we run 120 stores and want to test planograms on one category."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="moar-input resize-y"
          />
        </div>
      </div>

      {failed && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/[0.06] p-4 text-sm text-[var(--ink)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <div>
            <p className="font-semibold">{failed}</p>
            <p className="mt-1 text-[var(--sub)]">
              Your details are still here. Try again, or{' '}
              <a
                className="font-semibold text-[var(--accent-cyan)] underline"
                href={`mailto:${MOAR_EMAIL}?subject=${encodeURIComponent(
                  `${typeLabel}: ${topicLabel}`
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\n${message}`
                )}`}
              >
                email us directly
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="btn-moar !flex !w-full !justify-center disabled:opacity-60"
        >
          <span>{submitting ? 'Sending…' : 'Send enquiry'}</span>
          <span className="btn-moar-disc">
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
        <p className="mt-3 text-center text-xs text-[var(--mut)]">
          By sending this, you agree that MOAR Advisory may contact you about your
          enquiry.
        </p>
      </div>
    </form>
  );
}
