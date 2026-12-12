"use client";

import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { Icon } from "@/app/components/ui/Icon";
import { common } from "@/content/common";

export default function MobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("click", closeOnOutsideClick);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("click", closeOnOutsideClick);
    };
  }, [open]);

  return (
    <div className="site-menu" data-open={open} ref={rootRef}>
      <button
        type="button"
        className="site-menu__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? common.nav.closeMenu : common.nav.menu}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? "x" : "menu"} />
      </button>

      <div
        id={panelId}
        className="site-menu__panel"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a, button")) {
            setOpen(false);
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
