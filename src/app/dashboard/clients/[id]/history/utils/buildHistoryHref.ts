export function buildHistoryHref(
  tab: "sessions" | "purchase" | undefined,
  page: number,
) {
  const params = new URLSearchParams();
  if (tab) params.set("tab", tab);
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return `${search ? `?${search}` : ""}`;
}
