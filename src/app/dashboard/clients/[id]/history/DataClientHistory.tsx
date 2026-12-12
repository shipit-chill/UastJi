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
    <div className="space-y-4">
      <section className="u-card overflow-hidden">
        <div className="u-panel-head border-b border-[var(--u-color-line-soft)]">
          <HistoryTabs tab={tab} id={id} />
        </div>

        <div className="px-4 py-4 sm:px-5">
          <HistoryList items={result?.data?.items} kind={tab} />
        </div>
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
