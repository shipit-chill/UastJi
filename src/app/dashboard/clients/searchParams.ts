import { findClientSchema, pageSchema } from "@/schema/zod";
import { flattenError } from "zod/v4/core";
import { FindClientFieldErrors } from "./types";

export type ClientsQuery = {
  name?: string | null;
  phone?: string | null;
  page: number | null;
  pageSize: number;
};
export const CLIENTS_PAGE_SIZE = 4;
const initialClientsQuery: ClientsQuery = {
  name: "",
  phone: "",
  page: 1,
  pageSize: CLIENTS_PAGE_SIZE,
};
export type ParseResult =
  | { ok: true; query: ClientsQuery; fieldErrors: null }
  | { ok: false; query: ClientsQuery; fieldErrors: FindClientFieldErrors };

const first = (v: string | string[] | undefined) =>
  Array.isArray(v)
    ? (v.find((item) => item.trim() !== "") ?? undefined)
    : v && v.length > 0
      ? v
      : undefined;

export function parseClientsQuery(raw: {
  name?: string | string[];
  phone?: string | string[];
  page?: string | string[];
}): ParseResult {
  const { name, phone, page } = raw;

  const parsed = findClientSchema.safeParse({
    name: first(name),
    phone: first(phone),
  });
  const currentPage = pageSchema.parse(Number(first(page)) ?? 1);

  if (!parsed.success) {
    const { fieldErrors } = flattenError(parsed.error);
    return {
      fieldErrors,
      ok: false,
      query: initialClientsQuery,
    };
  }

  return {
    ok: true,
    fieldErrors: null,
    query: {
      ...initialClientsQuery,
      name: parsed.data.name,
      phone: parsed.data.phone,
      page: currentPage,
    },
  };
}
