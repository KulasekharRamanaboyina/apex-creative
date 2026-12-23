'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Copy } from 'lucide-react';
import { SERVICE_PILLARS } from '@/lib/services/data';
import { submitEnquiry } from '@/lib/contact/submit';

const EASE = [0.76, 0, 0.24, 1] as const;
const MAX_WORDS = 150;
const NOT_SURE = 'Not sure yet';
const INTERESTS = [...SERVICE_PILLARS.map((p) => p.name), NOT_SURE];
export const CONTACT_EMAIL = 'hello@apexcreative.online';

/* ------------------------------------------------------------------ */
/* Hero: headline + direct email with copy                              */
/* ------------------------------------------------------------------ */

export const ContactHero: React.FC = () => {
  const lines = ['Tell us what', "you're building."];

  return (
    <MotionConfig reducedMotion="user">
      <section className="ab-paper relative overflow-hidden border-b border-[var(--ab-line)] pb-16 pt-32 sm:pb-20 sm:pt-36">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <h1 className="font-heading font-black uppercase leading-[0.86] tracking-[-0.045em] text-[clamp(3rem,8.6vw,8.25rem)]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, ease: EASE, delay: 0.25 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="mt-10 flex flex-col gap-10 sm:mt-12 lg:flex-row lg:items-end lg:justify-between"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-[var(--ab-muted)] sm:text-xl">
              Fill in the sentence below and we&apos;ll get back to you within 24 business hours with next steps.
            </p>
            <EmailCopy />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

const EmailCopy: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <div className="min-w-0">
      <p className="text-sm font-semibold text-[var(--ab-muted)]">Prefer email?</p>
      <div className="mt-2 flex items-center gap-3">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="-my-2 min-w-0 py-2 font-heading text-xl font-black tracking-tight underline decoration-[var(--ab-gold)] decoration-2 underline-offset-[6px] [overflow-wrap:anywhere] hover:text-[var(--ab-hi)] sm:text-2xl"
        >
          {CONTACT_EMAIL}
        </a>
        <button
          type="button"
          onClick={copy}
          className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-[var(--ab-line)] transition-colors hover:border-[var(--ab-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ab-gold)]"
          aria-label={copied ? 'Email address copied' : 'Copy email address'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'done' : 'copy'}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {copied ? <Check className="size-4" strokeWidth={3} /> : <Copy className="size-4" strokeWidth={2.25} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <p aria-live="polite" className="mt-2 h-5 text-sm text-[var(--ab-muted)]">
        {copied ? 'Copied to clipboard' : ''}
      </p>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Form written as a sentence + what happens next                       */
/* ------------------------------------------------------------------ */

/** An input that sits inside a sentence and grows with what's typed. */
const Blank: React.FC<
  React.InputHTMLAttributes<HTMLInputElement> & { label: string; value: string; placeholder: string }
> = ({ label, value, placeholder, ...rest }) => (
  <label className="relative ml-2 inline-grid max-w-full align-baseline">
    <span className="sr-only">{label}</span>
    {/* Invisible copy sets the width, so the blank fits its text exactly */}
    <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-pre px-1 pb-1 font-black">
      {value || placeholder}
    </span>
    <input
      {...rest}
      value={value}
      placeholder={placeholder}
      size={1}
      className="col-start-1 row-start-1 w-full min-w-0 border-0 border-b-[3px] border-[var(--ab-line)] bg-transparent px-1 pb-1 font-black text-[var(--ab-fg)] outline-none transition-colors placeholder:text-[var(--ab-muted)] placeholder:opacity-60 focus:border-[var(--ab-gold)]"
    />
  </label>
);

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [honeypot, setHoneypot] = useState('');
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [interests, setInterests] = useState<string[]>([]);

  const wordCount = form.message.trim() ? form.message.trim().split(/\s+/).length : 0;
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const toggleInterest = (item: string) => {
    setInterests((prev) => {
      if (item === NOT_SURE) return prev.includes(NOT_SURE) ? [] : [NOT_SURE];
      const rest = prev.filter((x) => x !== NOT_SURE);
      return rest.includes(item) ? rest.filter((x) => x !== item) : [...rest, item];
    });
  };

  const onMessage = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const words = e.target.value.trim() ? e.target.value.trim().split(/\s+/) : [];
    setForm({ ...form, message: words.length <= MAX_WORDS ? e.target.value : words.slice(0, MAX_WORDS).join(' ') });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await submitEnquiry({ ...form, interests, website: honeypot });
    } catch (err) {
      console.error(err);
      setStatus('error');
      return;
    }
    setStatus('idle');
    setSubmitted(true);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ['#ffc900', '#080908', '#f5f3ef'] });
    }
  };

  const reset = () => {
    setForm({ name: '', email: '', company: '', message: '' });
    setInterests([]);
    setStatus('idle');
    setSubmitted(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="ab-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
          <div aria-live="polite" className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <div className="font-heading text-[clamp(1.5rem,3vw,2.625rem)] font-bold leading-[1.7] tracking-[-0.02em]">
                    <p>
                      Hi, my name is
                      <Blank label="Your name" placeholder="your name" required autoComplete="name" value={form.name} onChange={set('name')} />{' '}
                      and I work at
                      <Blank label="Company (optional)" placeholder="your company" autoComplete="organization" value={form.company} onChange={set('company')} />.
                    </p>
                    <p className="mt-2">
                      You can reach me at
                      <Blank label="Email" type="email" placeholder="you@company.com" required autoComplete="email" value={form.email} onChange={set('email')} />.
                    </p>
                  </div>

                  <fieldset className="mt-12">
                    <legend className="font-heading text-[clamp(1.5rem,3vw,2.625rem)] font-bold leading-tight tracking-[-0.02em]">
                      I&apos;d like help with
                    </legend>
                    <p className="mt-2 text-sm text-[var(--ab-muted)]">Pick any that apply.</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {INTERESTS.map((item) => {
                        const on = interests.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggleInterest(item)}
                            className={`inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 px-5 text-base font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ab-gold)] ${
                              on
                                ? 'border-[var(--ab-gold)] bg-[var(--ab-gold)] text-[#080908]'
                                : 'border-[var(--ab-line)] hover:border-[var(--ab-fg)]'
                            }`}
                          >
                            <AnimatePresence initial={false}>
                              {on && (
                                <motion.span
                                  initial={{ width: 0, opacity: 0 }}
                                  animate={{ width: 'auto', opacity: 1 }}
                                  exit={{ width: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <Check aria-hidden className="size-4" strokeWidth={3} />
                                </motion.span>
                              )}
                            </AnimatePresence>
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-12">
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="c-message"
                        className="font-heading text-[clamp(1.5rem,3vw,2.625rem)] font-bold leading-tight tracking-[-0.02em]"
                      >
                        Anything else?
                      </label>
                      <span
                        className={`shrink-0 text-sm tabular-nums ${wordCount >= MAX_WORDS ? 'font-semibold text-[var(--ab-hi)]' : 'text-[var(--ab-muted)]'}`}
                      >
                        {wordCount} / {MAX_WORDS} words
                      </span>
                    </div>
                    <textarea
                      id="c-message"
                      rows={4}
                      value={form.message}
                      onChange={onMessage}
                      placeholder="Goals, timing, links, budget range: whatever helps us understand the project."
                      className="mt-5 w-full resize-none rounded-2xl border-2 border-[var(--ab-line)] bg-transparent p-5 text-lg leading-relaxed text-[var(--ab-fg)] outline-none transition-colors placeholder:text-[var(--ab-muted)] placeholder:opacity-70 focus:border-[var(--ab-gold)]"
                    />
                  </div>

                  {/* Spam trap: hidden from people, often filled in by bots. */}
                  <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="ab-btn ab-btn-gold min-h-14 cursor-pointer px-10 text-base disabled:cursor-wait disabled:opacity-70"
                    >
                      {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                    </button>
                    <p className="text-sm text-[var(--ab-muted)]">Everything you share stays confidential.</p>
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="mt-6 max-w-xl border-l-[3px] border-[var(--ab-gold)] pl-4 text-base leading-relaxed">
                      Your enquiry didn&apos;t send. Check your connection and try again, or email us at{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-semibold underline decoration-[var(--ab-gold)] decoration-2 underline-offset-4"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <span className="grid size-16 place-items-center rounded-full bg-[var(--ab-gold)] text-[#080908]">
                    <Check aria-hidden className="size-8" strokeWidth={3} />
                  </span>
                  <h2 className="mt-8 font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.04em]">
                    Thanks, {form.name.split(' ')[0] || 'there'}.
                  </h2>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--ab-muted)]">
                    Your enquiry is sent. We&apos;ll reply to{' '}
                    <span className="font-semibold text-[var(--ab-fg)]">{form.email}</span> within 24 business hours.
                  </p>
                  <button type="button" onClick={reset} className="ab-btn ab-btn-ghost mt-10 cursor-pointer">
                    Send another enquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="ab-inverse rounded-[1.75rem] p-7 sm:p-9">
              <h2 className="font-heading text-2xl font-black tracking-tight">What happens next</h2>
              <ol className="relative mt-8 space-y-8">
                <span aria-hidden className="absolute bottom-4 left-4 top-4 w-px bg-[var(--ab-line)]" />
                {[
                  ['We read your note', 'and reply within 24 business hours.'],
                  ['We talk it through', 'on a short call about your goals and timing.'],
                  ['You get a proposal', 'with scope, timeline and cost, shaped around what you need.'],
                ].map(([title, text], i) => (
                  <li key={title} className="relative flex gap-4">
                    <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-[var(--ab-gold)] font-heading text-sm font-black text-[#080908]">
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-[var(--ab-muted)]">
                      <span className="block font-semibold text-[var(--ab-fg)]">{title}</span>
                      {text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </MotionConfig>
  );
};
