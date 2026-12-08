import HistoryList from "./components/HistoryList";
import HistoryPagination from "./components/HistoryPagination";
import HistoryTabs from "./components/HistoryTabs";
import { PAGE_SIZE, getHistoryPageState } from "./utils/getHistoryPage";

export const DataClientHistory = ({
  result,
  tab,
  page,
  id,
}: {
  result: getHistoryPageState;
  tab: "sessions" | "purchase" | undefined;
  page: number;
  id: string;
}) => {
  const total = result?.data?.total ?? 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <HistoryTabs tab={tab} id={id} />
        <HistoryList items={result?.data?.items} kind={tab} />
      </section>

      {total > 0 && (
        <HistoryPagination
          tab={tab}
          page={page}
          totalPages={totalPages}
          total={total}
          id={id}
        />
      )}
    </div>
  );
};
