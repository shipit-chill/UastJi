import { flattenError } from "zod/v4/core";

import { CLIENTS_PAGE_SIZE } from "@/lib/constants";
import { findClientSchema, pageSchema } from "@/schema";

import { FindClientFieldErrors } from "../types";
import { firstParams } from "./firstParams";

export type ClientsQuery = {
  name?: string | null;
  phone?: string | null;
  page: number | null;
  pageSize: number;
};
export { CLIENTS_PAGE_SIZE };

export const initialClientsQuery: ClientsQuery = {
  name: "",
  phone: "",
  page: 1,
  pageSize: CLIENTS_PAGE_SIZE,
};
export type ParseResult =
  | { ok: true; query: ClientsQuery; fieldErrors: null }
  | { ok: false; query: ClientsQuery; fieldErrors: FindClientFieldErrors };

export function parseClientsQuery(raw: {
  name?: string | string[];
  phone?: string | string[];
  page?: string | string[];
}): ParseResult {
  const { name, phone, page } = raw;

  const parsed = findClientSchema.safeParse({
    name: firstParams(name),
    phone: firstParams(phone),
  });
  const currentPage = pageSchema.parse(Number(firstParams(page)) ?? 1);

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
