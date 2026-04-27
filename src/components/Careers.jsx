import { useState } from 'react';
import { useRevealAll } from './hooks/useReveal';
import { useForm } from './hooks/useForm';
import { FormField, FormInput, FormSuccess } from '../Form/Form';
import '../Form/Form.css';
import '../Styles/Careers.css';

// Set to your Formspree endpoint, e.g. 'https://formspree.io/f/YOUR_ID'
const CAREERS_ENDPOINT = undefined;

export default function Careers() {
  const ref = useRevealAll();
  const { status, errors, submit } = useForm({
    storageKey: 'apex_careers_last',
    formType: 'careers',
    endpoint: CAREERS_ENDPOINT,
  });

  const [fields, setFields] = useState({ name: '', email: '', role: '' });
  const [honeypot, setHoneypot] = useState('');

  const handleChange = (e) => setFields((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    submit(fields, honeypot);
  };

  return (
    <section className="section" id="careers" aria-labelledby="careers-heading" ref={ref}>
      <div className="container">
        <div className="careers__layout">
          <div className="reveal">
            <span className="label">Work with us</span>
            <h2 className="section__title" id="careers-heading">
              Join us in making business security accessible
            </h2>
            <p className="section__desc">
              We're building a team that believes security expertise shouldn't be the exclusive
              domain of large organisations. If that mission resonates, we'd like to hear from you.
            </p>

            <div className="careers__role">
              <span className="careers__role-badge">Now hiring</span>
              <h4>Cyber Security Analyst</h4>
              <p>
                Work directly with SME clients across health checks, risk assessments, and ongoing
                advisory. Remote-first, UK-based.
              </p>
              <a href="#careers-form" className="btn-secondary careers__role-cta">
                Register your interest
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6h8M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div id="careers-form" className="reveal reveal-delay-1">
            <span className="label">Express interest</span>
            <h3 className="careers__form-title">Stay informed about roles</h3>
            <p className="careers__form-sub">
              Leave your email and we'll reach out when the right position opens.
            </p>

            {status === 'success' ? (
              <FormSuccess
                title="We've got your details"
                message="We'll be in touch when a relevant role comes up. Thank you for your interest in Apex CyberIntel."
              />
            ) : (
              <form className="form" onSubmit={handleSubmit} noValidate aria-label="Careers interest form">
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

                <FormField label="Full name" id="careers-name" error={errors.name}>
                  <FormInput
                    id="careers-name"
                    name="name"
                    placeholder="Your name"
                    required
                    autoComplete="name"
                    value={fields.name}
                    onChange={handleChange}
                  />
                </FormField>

                <FormField label="Work email" id="careers-email" error={errors.email}>
                  <FormInput
                    id="careers-email"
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

                <FormField label="Area of interest" id="careers-role" optional>
                  <FormInput
                    id="careers-role"
                    name="role"
                    placeholder="e.g. Security Analyst, Risk Consulting…"
                    value={fields.role}
                    onChange={handleChange}
                  />
                </FormField>

                {errors._global && <p className="form__global-error">{errors._global}</p>}

                <button
                  type="submit"
                  className="btn-primary form__submit"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending…' : 'Send expression of interest'}
                </button>

                <p className="form__note">We'll only contact you about relevant openings.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
