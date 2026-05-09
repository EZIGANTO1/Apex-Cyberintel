import { useState } from 'react';
import { useRevealAll } from '../components/hooks/useReveal';
import { useForm } from '../components/hooks/useForm';
import { FormField, FormInput, FormSuccess } from '../Form/Form';
import '../Form/Form.css';
import '../Styles/Contact.css';


const WAITLIST_ENDPOINT = undefined; // Set to your Formspree URL before launch

const REASSURANCE = [
  'Completely free — no credit card required',
  'Report delivered within 24 hours',
  'Your data is handled confidentially',
  'No sales pressure — just honest advice',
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
    storageKey: 'apex_contact_last',
    formType: 'contact',
    endpoint: WAITLIST_ENDPOINT,
  });

  const [fields, setFields] = useState({
    name: '',
    email: '',
    business: '',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');

  const handleChange = (e) =>
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    submit(fields, honeypot);
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading" ref={ref}>
      <div className="container">
        <div className="contact__layout">

          {/* Left — copy */}
          <div className="reveal">
            <span className="label">Get started</span>
            <h2 className="section__title" id="contact-heading">
              Request your free Cyber Risk Assessment
            </h2>
            <p className="section__desc">
              Fill in the form and we'll get back to you within 24 hours.
              We'll review your business, identify your key risks, and send
              you a clear report — at no cost.
            </p>

            <ul className="contact__reassurance">
              {REASSURANCE.map((point) => (
                <li key={point} className="contact__point">
                  <span className="contact__point-icon"><CheckIcon /></span>
                  <p>{point}</p>
                </li>
              ))}
            </ul>

            <div className="contact__direct">
              <p>Prefer to reach us directly?</p>
              <a href="mailto:apexcyberintelfirm@gmail.com" className="contact__email-link">
                apexcyberintelfirm@gmail.com
              </a>
              <a href="tel:+2348086348297" className="contact__phone-link">
                +234 808 634 8297
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal reveal-delay-1">
            {status === 'success' ? (
              <FormSuccess
                title="Request received!"
                message="Thank you. We'll review your details and send your free Cyber Risk Assessment report within 24 hours. Check your inbox."
              />
            ) : (
              <form
                className="form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Cyber Risk Assessment request form"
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

                <FormField label="Your name" id="c-name" error={errors.name}>
                  <FormInput
                    id="c-name"
                    name="name"
                    placeholder="Jane Okafor"
                    required
                    autoComplete="name"
                    value={fields.name}
                    onChange={handleChange}
                  />
                </FormField>

                <FormField label="Email address" id="c-email" error={errors.email}>
                  <FormInput
                    id="c-email"
                    name="email"
                    type="email"
                    placeholder="jane@yourbusiness.com"
                    required
                    autoComplete="email"
                    value={fields.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </FormField>

                <FormField label="Business name" id="c-business" optional>
                  <FormInput
                    id="c-business"
                    name="business"
                    placeholder="Your company or organisation"
                    autoComplete="organization"
                    value={fields.business}
                    onChange={handleChange}
                  />
                </FormField>

                <FormField label="What would you like help with?" id="c-message" optional>
                  <textarea
                    id="c-message"
                    name="message"
                    className="form__input form__textarea"
                    placeholder="Tell us a bit about your business or your security concerns..."
                    rows={4}
                    value={fields.message}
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
                  {status === 'submitting' ? 'Sending…' : 'Request Free Assessment'}
                  {status !== 'submitting' && <ArrowIcon />}
                </button>

                <p className="form__note">
                  By submitting this form you agree to our{' '}
                  <a href="/privacy">Privacy Policy</a>.
                  We will never share your information.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
