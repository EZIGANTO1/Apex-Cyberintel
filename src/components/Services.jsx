import { useRevealAll } from './hooks/useReveal';
import '../Styles/Services.css';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 7h8M7.5 4l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SERVICES = [
  {
    title: 'Security Health Check',
    description:
      'A comprehensive assessment of your current cyber posture. We identify your vulnerabilities, prioritise the risks that matter, and give you a clear remediation roadmap.',
    linkLabel: 'Get yours now',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2L17.5 5V11C17.5 15 14.5 18.5 11 19.5C7.5 18.5 4.5 15 4.5 11V5L11 2Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7.5 11l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Cyber Insurance Readiness',
    description:
      'Most SMEs are underinsured or unable to evidence their security controls when a claim arises. We prepare your documentation, audit your controls, and help you get insured and stay insured.',
    linkLabel: 'Learn more',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="4" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7 9h8M7 13h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Ongoing Protection',
    description:
      'Continuous monitoring, quarterly reviews, and access to a dedicated security adviser, so your defences evolve as threats evolve. An always-on security function without the in-house cost.',
    linkLabel: 'Get started',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.4" />
        <path d="M11 7v4l2.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRevealAll();

  return (
    <section className="section" id="services" aria-labelledby="services-heading" ref={ref}>
      <div className="container">
        <header className="section__header reveal">
          <span className="label">What we do</span>
          <h2 className="section__title" id="services-heading">
            Protection that scales with your business
          </h2>
          <p className="section__desc">
            Three focused services that cover your most critical exposure areas — without the
            complexity of enterprise security budgets.
          </p>
        </header>

        <ul className="services__grid">
          {SERVICES.map((service, i) => (
            <li key={service.title} className={`service-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}>
              <div className="service-card__icon" aria-hidden="true">
                {service.icon}
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
              <a href="#contact" className="service-card__link" aria-label={`${service.linkLabel} — ${service.title}`}>
                {service.linkLabel}
                <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
