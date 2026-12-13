import Link from "next/link";

import { common } from "@/content/common";
import { landing } from "@/content/landing";

import { Logo } from "./ui/Logo";

const Footer = () => {
  return (
    <footer className="site-footer landing-footer">
      <div className="u-container">
        <div className="landing-footer__grid">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-[0.8rem] leading-relaxed text-[var(--u-color-muted)]">
              {landing.footer.description}
            </p>
          </div>

          {landing.footer.columns.map((column) => (
            <div key={column.title}>
              <p className="landing-footer__title">{column.title}</p>
              <nav className="landing-footer__links">
                {column.links.map((link) => (
                  <Link key={`${column.title}-${link.label}`} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="landing-footer__bottom">
          <span>{common.footer.copyright}</span>
          <span>{common.footer.note}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
