import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Button } from './Button';

const SUBJECT_OPTIONS = [
  'Admissions 2026 Enquiry',
  'Campus Visit Request',
  'Scholarship & Seva Support',
  'Parent-Teacher Meeting',
  'General Campus Query',
];

export const ContactForm: React.FC = () => {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const formWrapRef = useRef<HTMLFormElement | null>(null);
  const thankYouRef = useRef<HTMLDivElement | null>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [subjectOpen, setSubjectOpen] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent' | 'done'>('idle');

  const prefersReducedMotion = usePrefersReducedMotion();

  // Custom subject dropdown height tween
  useGSAP(
    () => {
      const dd = dropdownRef.current;
      if (!dd) return;
      if (prefersReducedMotion) {
        gsap.set(dd, { height: subjectOpen ? 'auto' : 0, opacity: subjectOpen ? 1 : 0 });
        return;
      }
      if (subjectOpen) {
        gsap.to(dd, { height: 'auto', opacity: 1, duration: 0.4, ease: 'power3.out' });
      } else {
        gsap.to(dd, { height: 0, opacity: 0, duration: 0.3, ease: 'power3.in' });
      }
    },
    { scope: scopeRef, dependencies: [subjectOpen, prefersReducedMotion] }
  );

  const shakeField = (fieldName: string) => {
    if (prefersReducedMotion || !scopeRef.current) return;
    const el = scopeRef.current.querySelector(`[data-field="${fieldName}"]`);
    if (!el) return;
    gsap.fromTo(
      el,
      { x: 0 },
      {
        keyframes: [
          { x: -6, duration: 0.06 },
          { x: 6, duration: 0.06 },
          { x: -5, duration: 0.06 },
          { x: 5, duration: 0.06 },
          { x: 0, duration: 0.06 },
        ],
        ease: 'power2.out',
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState !== 'idle') return;

    const nextErrors: Record<string, string> = {};
    if (!firstName.trim()) nextErrors.firstName = 'Please enter a first name.';
    if (!lastName.trim()) nextErrors.lastName = 'Please enter a last name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!subject) nextErrors.subject = 'Please select a subject.';
    if (!message.trim()) nextErrors.message = 'Please write a short message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      Object.keys(nextErrors).forEach((key) => shakeField(key));
      return;
    }

    setErrors({});
    setSubmitState('submitting');

    window.setTimeout(() => {
      setSubmitState('sent');
      window.setTimeout(() => {
        if (prefersReducedMotion || !formWrapRef.current) {
          setSubmitState('done');
          return;
        }
        gsap.to(formWrapRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.35,
          ease: 'power2.in',
          onComplete: () => {
            setSubmitState('done');
            window.requestAnimationFrame(() => {
              if (thankYouRef.current) {
                gsap.fromTo(
                  thankYouRef.current,
                  { opacity: 0, y: 16 },
                  { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
                );
              }
            });
          },
        });
      }, 650);
    }, 650);
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmitState('idle');
  };

  const renderFloatingLabel = (id: string, label: string, value: string, isError?: boolean) => {
    const elevated = focusedField === id || value.length > 0;
    return (
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
          elevated
            ? 'top-2 text-[11px] font-label uppercase tracking-wider'
            : 'top-4 text-body-md font-body'
        } ${isError ? 'text-light-error' : elevated ? 'text-navy' : 'text-headline-muted'}`}
      >
        {label}
      </label>
    );
  };

  if (submitState === 'done') {
    return (
      <div
        ref={thankYouRef}
        className="border border-divider bg-light-surface-container-low rounded-sm p-gutter-xl flex flex-col items-start gap-gutter-md"
      >
        <span className="w-12 h-12 rounded-sm bg-lime text-on-lime inline-flex items-center justify-center">
          <span className="material-symbols-outlined text-2xl" aria-hidden="true">
            check
          </span>
        </span>
        <h3 className="font-headline text-headline-lg text-light-on-surface">
          Message Received — Thank You
        </h3>
        <p className="font-body text-body-lg text-body-grey max-w-lg">
          Our campus office in Kuruda has received your enquiry regarding{' '}
          <strong className="text-light-on-surface">{subject}</strong> and will respond within one
          school working day.
        </p>
        <Button variant="secondary" onClick={handleReset} showArrow={false}>
          Send Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <div ref={scopeRef}>
      <form ref={formWrapRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
        {/* Side-by-Side First Name & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div data-field="firstName">
            <div
              className={`relative border rounded-sm bg-light-surface transition-colors duration-250 ${
                errors.firstName
                  ? 'border-light-error'
                  : focusedField === 'firstName'
                    ? 'border-light-on-surface'
                    : 'border-divider'
              }`}
            >
              {renderFloatingLabel('contact-first-name', 'First Name', firstName, Boolean(errors.firstName))}
              <input
                id="contact-first-name"
                type="text"
                value={firstName}
                onFocus={() => setFocusedField('firstName')}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  if (errors.firstName) setErrors((prev) => ({ ...prev, firstName: '' }));
                }}
                className="w-full pt-6 pb-2.5 px-4 bg-transparent font-body text-body-md text-light-on-surface focus:outline-none"
              />
            </div>
            {errors.firstName && (
              <p className="text-xs font-body text-light-error mt-1.5">{errors.firstName}</p>
            )}
          </div>

          <div data-field="lastName">
            <div
              className={`relative border rounded-sm bg-light-surface transition-colors duration-250 ${
                errors.lastName
                  ? 'border-light-error'
                  : focusedField === 'lastName'
                    ? 'border-light-on-surface'
                    : 'border-divider'
              }`}
            >
              {renderFloatingLabel('contact-last-name', 'Last Name', lastName, Boolean(errors.lastName))}
              <input
                id="contact-last-name"
                type="text"
                value={lastName}
                onFocus={() => setFocusedField('lastName')}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => {
                  setLastName(e.target.value);
                  if (errors.lastName) setErrors((prev) => ({ ...prev, lastName: '' }));
                }}
                className="w-full pt-6 pb-2.5 px-4 bg-transparent font-body text-body-md text-light-on-surface focus:outline-none"
              />
            </div>
            {errors.lastName && (
              <p className="text-xs font-body text-light-error mt-1.5">{errors.lastName}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div data-field="email">
          <div
            className={`relative border rounded-sm bg-light-surface transition-colors duration-250 ${
              errors.email
                ? 'border-light-error'
                : focusedField === 'email'
                  ? 'border-light-on-surface'
                  : 'border-divider'
            }`}
          >
            {renderFloatingLabel('contact-email', 'Email Address', email, Boolean(errors.email))}
            <input
              id="contact-email"
              type="email"
              value={email}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              className="w-full pt-6 pb-2.5 px-4 bg-transparent font-body text-body-md text-light-on-surface focus:outline-none"
            />
          </div>
          {errors.email && (
            <p className="text-xs font-body text-light-error mt-1.5">{errors.email}</p>
          )}
        </div>

        {/* Phone with Country Flag & Code */}
        <div data-field="phone">
          <div
            className={`flex items-stretch border rounded-sm bg-light-surface transition-colors duration-250 ${
              errors.phone
                ? 'border-light-error'
                : focusedField === 'phone'
                  ? 'border-light-on-surface'
                  : 'border-divider'
            }`}
          >
            <div className="px-3.5 border-r border-divider flex items-center gap-2 bg-light-surface-container-low shrink-0">
              <span role="img" aria-label="India">
                🇮🇳
              </span>
              <span className="font-mono text-mono-sm text-navy">+91</span>
            </div>
            <div className="relative flex-1">
              {renderFloatingLabel('contact-phone', 'Phone Number', phone, Boolean(errors.phone))}
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onFocus={() => setFocusedField('phone')}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                }}
                className="w-full pt-6 pb-2.5 px-4 bg-transparent font-body text-body-md text-light-on-surface focus:outline-none"
              />
            </div>
          </div>
          {errors.phone && (
            <p className="text-xs font-body text-light-error mt-1.5">{errors.phone}</p>
          )}
        </div>

        {/* Custom Subject Dropdown (+ rotates to ×) */}
        <div data-field="subject" className="relative">
          <button
            type="button"
            aria-expanded={subjectOpen}
            onClick={() => setSubjectOpen((prev) => !prev)}
            className={`w-full px-4 py-4 border rounded-sm bg-light-surface flex items-center justify-between gap-4 text-left transition-colors duration-250 cursor-pointer ${
              errors.subject
                ? 'border-light-error'
                : subjectOpen
                  ? 'border-light-on-surface'
                  : 'border-divider'
            }`}
          >
            <div className="flex flex-col">
              <span className="font-label text-[11px] uppercase tracking-wider text-navy">
                Subject
              </span>
              <span
                className={`font-body text-body-md mt-0.5 ${
                  subject ? 'text-light-on-surface' : 'text-headline-muted'
                }`}
              >
                {subject || 'Select a topic of enquiry'}
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`material-symbols-outlined text-xl text-navy transition-transform duration-300 ${
                subjectOpen ? 'rotate-45' : 'rotate-0'
              }`}
            >
              add
            </span>
          </button>

          <div
            ref={dropdownRef}
            style={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-x border-b border-divider bg-light-surface rounded-b-sm"
          >
            <ul role="listbox" aria-label="Enquiry subject options" className="py-1">
              {SUBJECT_OPTIONS.map((option) => (
                <li key={option}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={subject === option}
                    onClick={() => {
                      setSubject(option);
                      setSubjectOpen(false);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: '' }));
                    }}
                    className={`w-full text-left px-4 py-3 font-body text-body-md transition-colors cursor-pointer ${
                      subject === option
                        ? 'bg-lime/30 text-navy font-medium'
                        : 'text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {option}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          {errors.subject && (
            <p className="text-xs font-body text-light-error mt-1.5">{errors.subject}</p>
          )}
        </div>

        {/* Message Textarea */}
        <div data-field="message">
          <div
            className={`relative border rounded-sm bg-light-surface transition-colors duration-250 ${
              errors.message
                ? 'border-light-error'
                : focusedField === 'message'
                  ? 'border-light-on-surface'
                  : 'border-divider'
            }`}
          >
            {renderFloatingLabel('contact-message', 'Message for Campus Office', message, Boolean(errors.message))}
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onFocus={() => setFocusedField('message')}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
              }}
              className="w-full pt-7 pb-3 px-4 bg-transparent font-body text-body-md text-light-on-surface focus:outline-none resize-y"
            />
          </div>
          {errors.message && (
            <p className="text-xs font-body text-light-error mt-1.5">{errors.message}</p>
          )}
        </div>

        {/* Lime Submit Button with Spinner -> Sent check icon */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            disabled={submitState !== 'idle'}
            showArrow={submitState === 'idle'}
          >
            {submitState === 'submitting' ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-navy border-t-transparent rounded-full animate-spin" />
                <span>Sending...</span>
              </span>
            ) : submitState === 'sent' ? (
              <span className="inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  check_circle
                </span>
                <span>Sent</span>
              </span>
            ) : (
              <span>Send Message</span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};
