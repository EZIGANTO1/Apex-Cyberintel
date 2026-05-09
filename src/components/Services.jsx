import { useRevealAll } from './hooks/useReveal';
import '../Styles/Services.css';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 7h8M7.5 4l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SERVICES = [
  {
    tag: 'Primary Service',
    title: 'Cyber Risk Assessment',
    description: 'We check your systems for weaknesses and tell you exactly what needs to be fixed — in plain language, with clear priorities.',
    detail: 'This is our core offering and the best place to start. Free for new clients.',
    linkLabel: 'Request yours free',
    highlight: true,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L19 6.5V12C19 16 16 19.5 12 21C8 19.5 5 16 5 12V6.5L12 3Z"
          stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 12l2.5 2.5L15 9" stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tag: 'Intelligence',
    title: 'Threat Intelligence Reports',
    description: 'We track and analyse cyber threats targeting your industry and region — so you can stay ahead of attackers.',
    detail: 'Delivered as clear, regular reports you can actually read and act on.',
    linkLabel: 'Learn more',
    highlight: false,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 12h1M16 12h1M12 7v1M12 16v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    tag: 'Investigations',
    title: 'OSINT Investigations',
    description: 'We find out what sensitive information about your business is publicly visible online — and help you reduce your exposure.',
    detail: 'Using open-source intelligence techniques used by professional investigators.',
    linkLabel: 'Find out more',
    highlight: false,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 11h4M11 9v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRevealAll();

  return (
    <section className="section section--alt" id="services" aria-labelledby="services-heading" ref={ref}>
      <div className="container">

        <header className="section__header reveal">
          <span className="label">Our Services</span>
          <h2 className="section__title" id="services-heading">
            What we do for your business
          </h2>
          <p className="section__desc">
            Three focused services that tackle your most critical security needs.
            No complicated packages — just clear, practical help.
          </p>
        </header>

        <ul className="services__grid">
          {SERVICES.map((service, i) => (
            <li
              key={service.title}
              className={`service-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}${service.highlight ? ' service-card--primary' : ''}`}
            >
              {/* "Most Popular" badge — only on primary card */}
              {service.highlight && (
                <span className="service-card__badge">Most Popular — Start Here</span>
              )}

              {/* Icon box */}
              <div className="service-card__icon" aria-hidden="true">
                {service.icon}
              </div>

              {/* Category tag */}
              <span className="service-card__category">{service.tag}</span>

              {/* Title */}
              <h3 className="service-card__title">{service.title}</h3>

              {/* Main description */}
              <p className="service-card__desc">{service.description}</p>

              {/* Supporting detail */}
              {service.detail && (
                <p className="service-card__detail">{service.detail}</p>
              )}

              {/* CTA link */}
              <a
                href="#contact"
                className="service-card__link"
                aria-label={`${service.linkLabel} — ${service.title}`}
              >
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
