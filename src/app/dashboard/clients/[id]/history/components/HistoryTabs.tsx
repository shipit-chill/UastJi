import Link from "next/link";

import { clients as clientsContent } from "@/content/clients";

const tabs = [
  { key: "sessions", label: clientsContent.history.tabs.sessions },
  { key: "purchase", label: clientsContent.history.tabs.purchase },
];

const HistoryTabs = ({ tab, id }: { tab: string | undefined; id: string }) => {
  return (
    <nav
      aria-label={clientsContent.history.tabsAria}
      className="inline-flex flex-wrap items-center gap-1 rounded-[var(--u-radius-md)] border border-[var(--u-color-line)] bg-[var(--u-color-canvas-2)] p-1"
    >
      {tabs.map((item) => {
        const isActive = tab === item.key;

        return (
          <Link
            key={item.key}
            href={`/dashboard/clients/${id}/history?tab=${item.key}`}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-[var(--u-radius-sm)] px-4 py-1.5 text-[0.8rem] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--u-color-brand-ring)] ${
              isActive
                ? "bg-[var(--u-color-surface)] text-[var(--u-color-ink)] shadow-[var(--u-shadow-xs)]"
                : "text-[var(--u-color-muted)] hover:text-[var(--u-color-ink)]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default HistoryTabs;
