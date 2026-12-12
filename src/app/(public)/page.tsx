import type { Metadata } from "next";
import Link from "next/link";

import { Icon, type IconName } from "@/app/components/ui/Icon";
import { landing } from "@/content/landing";

export const metadata: Metadata = {
  title: landing.meta.title,
  description: landing.meta.description,
};

const toneClass = {
  success: "u-badge--success",
  warning: "u-badge--warning",
  neutral: "u-badge--neutral",
} as const;

const bars = [42, 58, 50, 76, 66, 88, 100];

export default function Home() {
  return (
    <>
      <section className="landing-hero">
        <div className="u-container landing-hero__grid">
          <div className="u-animate-fade-up">
            <span className="landing-hero__badge">
              <Icon name="sparkle" size={14} />
              {landing.hero.eyebrow}
            </span>

            <h1 className="landing-hero__title">
              {landing.hero.titleLead} <span>{landing.hero.titleAccent}</span>
            </h1>

            <p className="landing-hero__lead">{landing.hero.description}</p>

            <div className="landing-hero__actions">
              <Link href="/login" className="u-btn u-btn--secondary u-btn--lg">
                {landing.hero.primary}
              </Link>
            </div>

            <div className="landing-hero__trust">
              {landing.hero.trust.map((item) => (
                <span key={item}>
                  <Icon name="check-circle" size={15} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div id="clients" className="landing-preview u-animate-scale-in">
            <div className="landing-preview__card">
              <div className="landing-preview__head">
                <div>
                  <p className="text-[0.82rem] font-semibold text-[var(--u-color-ink)]">
                    {landing.preview.title}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] text-[var(--u-color-subtle)]">
                    {landing.preview.subtitle}
                  </p>
                </div>
                <span className="u-badge u-badge--success">
                  {landing.preview.badge}
                </span>
              </div>

              <div className="landing-preview__stats">
                {landing.preview.stats.map((stat) => (
                  <div key={stat.label} className="landing-preview__stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="landing-preview__list">
                {landing.preview.clients.map((client) => (
                  <div key={client.name} className="landing-preview__client">
                    <span
                      className={`u-avatar u-avatar--sm u-avatar--${client.tone}`}
                    >
                      {client.initials}
                    </span>
                    <div className="landing-preview__client-main">
                      <p className="landing-preview__client-name">
                        {client.name}
                      </p>
                      <p className="landing-preview__client-info">
                        {client.info}
                      </p>
                    </div>
                    <span
                      className={`u-badge ${toneClass[client.tone as keyof typeof toneClass]}`}
                    >
                      {client.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="landing-preview__action">
                <Icon name="plus" size={15} />
                {landing.preview.action}
              </div>
            </div>

            <div className="landing-float landing-float--top u-animate-float">
              <p className="landing-float__title">
                <Icon name="bell" size={13} />
                {landing.preview.floating.title}
              </p>
              <p className="landing-float__text">
                {landing.preview.floating.subtitle}
              </p>
            </div>

            <div className="landing-float landing-float--bottom">
              <p className="landing-float__title">
                {landing.preview.floating.membership}
              </p>
              <p className="landing-float__text">
                {landing.preview.floating.membershipNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="landing-marquee">
        <div className="u-container landing-marquee__inner">
          {landing.marquee.map((item) => (
            <span key={item.label} className="landing-marquee__item">
              <Icon name={item.icon as IconName} size={16} />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <section id="features" className="u-section">
        <div className="u-container">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="u-eyebrow">{landing.features.eyebrow}</p>
              <h2 className="u-h2 mt-2 max-w-xl">{landing.features.title}</h2>
            </div>
            <p className="u-lead max-w-md text-[0.88rem]">
              {landing.features.description}
            </p>
          </div>

          <div className="landing-features mt-8">
            {landing.features.items.map((feature, index) => (
              <article
                key={feature.title}
                className={`landing-feature u-animate-fade-up u-delay-${index + 1}`}
              >
                <span className="landing-feature__icon">
                  <Icon name={feature.icon as IconName} size={20} />
                </span>
                <h3 className="landing-feature__title">{feature.title}</h3>
                <p className="landing-feature__text">{feature.description}</p>
                <Link href="/registration" className="landing-feature__link">
                  {landing.features.more}
                  <Icon name="arrow-right" size={13} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="u-section pt-0">
        <div className="u-container">
          <div className="landing-band">
            <div className="landing-band__grid">
              <div>
                <p className="landing-band__eyebrow">{landing.stats.eyebrow}</p>
                <h2 className="landing-band__title">{landing.stats.title}</h2>
                <p className="landing-band__text">
                  {landing.stats.description}
                </p>
                <ul className="landing-band__list">
                  {landing.stats.items.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={14} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="landing-band__cards">
                  {landing.stats.cards.map((card) => (
                    <div key={card.label} className="landing-band__card">
                      <strong>{card.value}</strong>
                      <span>{card.label}</span>
                    </div>
                  ))}

                  <div className="landing-band__chart">
                    <div className="landing-band__chart-head">
                      <span>{landing.stats.chartTitle}</span>
                      <span className="text-[#5FE0A4]">
                        {landing.stats.chartBadge}
                      </span>
                    </div>
                    <div className="landing-band__bars">
                      {bars.map((height, index) => (
                        <i key={index} style={{ height: `${height}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="steps" className="u-section pt-0">
        <div className="u-container">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="u-eyebrow">{landing.steps.eyebrow}</p>
              <h2 className="u-h2 mt-2 max-w-lg">{landing.steps.title}</h2>
            </div>
            <p className="u-lead max-w-md text-[0.88rem]">
              {landing.steps.description}
            </p>
          </div>

          <div className="landing-steps mt-8">
            {landing.steps.items.map((step, index) => (
              <article
                key={step.number}
                className={`landing-step u-animate-fade-up u-delay-${index + 1}`}
              >
                <p className="landing-step__number">{step.number}</p>
                <h3 className="landing-step__title">{step.title}</h3>
                <p className="landing-step__text">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="u-section pt-0">
        <div className="u-container">
          <div className="landing-cta">
            <div>
              <h2 className="landing-cta__title">{landing.cta.title}</h2>
              <p className="landing-cta__text">{landing.cta.description}</p>
            </div>
            <div className="landing-cta__actions">
              <Link
                href="/registration"
                className="u-btn u-btn--lg u-btn--on-brand"
              >
                {landing.cta.primary}
                <Icon name="arrow-right" size={16} />
              </Link>
              <p className="landing-cta__hint">
                {landing.cta.secondaryPrefix}{" "}
                <Link href="/login">{landing.cta.secondary}</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
