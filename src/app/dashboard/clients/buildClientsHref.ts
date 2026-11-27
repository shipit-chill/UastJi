import { ClientsQuery } from "./utils/searchParams";

export function buildClientsHref(query: ClientsQuery, page: number) {
  const params = new URLSearchParams();
  if (query.name) params.set("name", query.name);
  if (query.phone) params.set("phone", query.phone);
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return `/dashboard/clients${search ? `?${search}` : ""}`;
}
