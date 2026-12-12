import { Suspense } from "react";

import HeaderNav from "./HeaderNav";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavFallback from "./NavFallback";
import SessionLinks from "./SessionLinks";

export default function Header() {
  return (
    <header className="site-header">
      <div className="u-container site-header__inner">
        <Logo />

        <MobileMenu>
          <HeaderNav />

          <div className="site-header__actions">
            <Suspense fallback={<NavFallback />}>
              <SessionLinks />
            </Suspense>
          </div>
        </MobileMenu>
      </div>
    </header>
  );
}
