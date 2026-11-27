import Link from "next/link";

const tabs = [
  { key: "sessions", label: "Посещения" },
  { key: "purchase", label: "Покупки" },
];

const HistoryTabs = ({ tab, id }: { tab: string | undefined; id: string }) => {
  return (
    <nav
      aria-label="Разделы истории"
      className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
    >
      {tabs.map((item) => {
        const isActive = tab === item.key;

        return (
          <Link
            key={item.key}
            href={`/dashboard/clients/${id}/history?tab=${item.key}`}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
              isActive
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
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
