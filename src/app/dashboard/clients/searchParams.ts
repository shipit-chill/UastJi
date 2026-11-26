import { findClientSchema } from "@/schema/zod";
import { flattenError } from "zod/v4/core";
import { FindClientFieldErrors } from "./types";

type ClientsQuery = {
  name?: string | null;
  phone?: string | null;
  page: number;
  pageSize: number;
};
const initialClientsQuery: ClientsQuery = {
  name: "",
  phone: "",
  page: 0,
  pageSize: 0,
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
}): ParseResult {
  const { name, phone } = raw;

  const parsed = findClientSchema.safeParse({
    name: first(name),
    phone: first(phone),
  });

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
    },
  };
}
