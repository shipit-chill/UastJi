import type { ReactNode } from "react";

import Image from "next/image";

import { Icon } from "@/app/components/ui/Icon";
import { Logo } from "@/app/components/ui/Logo";
import { auth } from "@/content/auth";

export default function AuthShell({
  children,
  quote,
}: {
  children: ReactNode;
  quote: string;
}) {
  return (
    <div className="auth-shell">
      <section className="auth-panel">
        <div className="auth-form">
          <Logo priority />
          {children}
        </div>
      </section>

      <aside className="auth-aside">
        <Image
          src="/brand/uastji-mark.svg"
          alt=""
          width={680}
          height={680}
          className="auth-aside__mark"
          unoptimized
        />

        <div className="absolute top-8 right-8 z-[1]">
          <div className="auth-stat">
            <span className="auth-stat__icon">
              <Icon name="calendar-check" size={17} />
            </span>
            <div>
              <p className="auth-stat__label">{auth.aside.statTitle}</p>
              <p className="auth-stat__value">{auth.aside.statValue}</p>
            </div>
          </div>
        </div>

        <div className="auth-aside__inner">
          <div className="my-auto">
            <p className="auth-quote">{quote}</p>

            <div className="auth-author">
              <span className="u-avatar u-avatar--brand u-avatar--md">АК</span>
              <div>
                <p className="auth-author__name">{auth.aside.author}</p>
                <p className="auth-author__role">{auth.aside.role}</p>
              </div>
            </div>

            <ul className="auth-features">
              {auth.aside.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check-circle" size={15} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
