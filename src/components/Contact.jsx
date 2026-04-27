import { useState } from 'react';
import { useRevealAll } from '../components/hooks/useReveal';
import { useForm } from '../components/hooks/useForm';
import { FormField, FormInput, FormSuccess } from '../Form/Form';
import '../Form/Form.css';
import '../Styles/Contact.css';

// Set to your Formspree endpoint, e.g. 'https://formspree.io/f/YOUR_ID'
const WAITLIST_ENDPOINT = undefined;

const REASSURANCE = [
  'No credit card required',
  'Results delivered within 3 business days',
  'Your data is handled in line with UK GDPR',
  'No sales calls unless you request one',
];

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 7h8M7.5 4l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Contact() {
  const ref = useRevealAll();
  const { status, errors, submit } = useForm({
    storageKey: 'apex_waitlist_last',
    formType: 'waitlist',
    endpoint: WAITLIST_ENDPOINT,
  });

  const [fields, setFields] = useState({
    first_name: '',
    last_name: '',
    email: '',
    company: '',
  });
  const [honeypot, setHoneypot] = useState('');

  const handleChange = (e) =>
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    submit(fields, honeypot);
  };

  return (
    <section className="section section--alt" id="contact" aria-labelledby="contact-heading" ref={ref}>
      <div className="container">
        <div className="contact__layout">
          {/* Left — copy + reassurance */}
          <div className="reveal">
            <span className="label">Get started</span>
            <h2 className="section__title" id="contact-heading">
              Start with a Security Health Check
            </h2>
            <p className="section__desc">
              No commitment. No jargon. Just a clear picture of where your business stands and
              what to do about it.
            </p>

            <ul className="contact__reassurance" role="list">
              {REASSURANCE.map((point) => (
                <li key={point} className="contact__point" role="listitem">
                  <span className="contact__point-icon">
                    <CheckIcon />
                  </span>
                  <p>{point}</p>
                </li>
              ))}
            </ul>

            <p className="contact__email-line">
              Or reach us directly at{' '}
              <a href="mailto:hello@apexcyberintel.com" className="contact__email-link">
                hello@apexcyberintel.com
              </a>
            </p>
          </div>

          {/* Right — form */}
          <div className="reveal reveal-delay-1">
            {status === 'success' ? (
              <FormSuccess
                title="You're on the list"
                message="We'll be in touch within 3 business days with your personalised Security Health Check report. Watch your inbox."
              />
            ) : (
              <form
                className="form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Waitlist and contact form"
              >
                {/* Honeypot */}
                <input
                  className="hp-field"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />

                <div className="form__row">
                  <FormField label="First name" id="wl-first" error={errors.first_name}>
                    <FormInput
                      id="wl-first"
                      name="first_name"
                      placeholder="Jane"
                      required
                      autoComplete="given-name"
                      value={fields.first_name}
                      onChange={handleChange}
                    />
                  </FormField>
                  <FormField label="Last name" id="wl-last" error={errors.last_name}>
                    <FormInput
                      id="wl-last"
                      name="last_name"
                      placeholder="Smith"
                      required
                      autoComplete="family-name"
                      value={fields.last_name}
                      onChange={handleChange}
                    />
                  </FormField>
                </div>

                <FormField label="Work email" id="wl-email" error={errors.email}>
                  <FormInput
                    id="wl-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    required
                    autoComplete="email"
                    value={fields.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </FormField>

                <FormField label="Company" id="wl-company" optional>
                  <FormInput
                    id="wl-company"
                    name="company"
                    placeholder="Acme Ltd"
                    autoComplete="organization"
                    value={fields.company}
                    onChange={handleChange}
                  />
                </FormField>

                {errors._global && (
                  <p className="form__global-error">{errors._global}</p>
                )}

                <button
                  type="submit"
                  className="btn-primary form__submit"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending…' : 'Request my Health Check'}
                  {status !== 'submitting' && <ArrowIcon />}
                </button>

                <p className="form__note">
                  By submitting this form you agree to our{' '}
                  <a href="/privacy">Privacy Policy</a>. We will never sell your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
