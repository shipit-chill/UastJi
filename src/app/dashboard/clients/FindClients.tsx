import Button from "@/app/components/Button";
import Link from "next/link";
import { findClientsFields } from "./fields";
import { ParseResult } from "./utils/searchParams";

const inputClass =
  "w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500";

const FindClients = ({
  searchParamsResult,
}: {
  searchParamsResult: ParseResult;
}) => {
  const { name, phone } = searchParamsResult.query;
  const nameErrors = searchParamsResult.fieldErrors?.name ?? [];
  const phoneErrors = searchParamsResult.fieldErrors?.phone ?? [];
  const hasNameError = nameErrors.length > 0;
  const hasPhoneError = phoneErrors.length > 0;

  return (
    <div className="border-b border-slate-100 bg-slate-50/60 px-6 py-4">
      <form
        method="get"
        action="/dashboard/clients"
        key={"form-get-/dashboard/clients"}
        className="grid gap-3 sm:grid-cols-2"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="find-client-name"
            className="block text-sm font-medium text-slate-700"
          >
            {findClientsFields.name.label}
          </label>
          <input
            id="find-client-name"
            name="name"
            type="text"
            defaultValue={name ?? ""}
            placeholder={findClientsFields.name.placeholder}
            aria-invalid={hasNameError || undefined}
            aria-describedby={
              hasNameError ? "find-client-name-error" : undefined
            }
            className={`${inputClass} ${
              hasNameError
                ? "border-red-300 focus:border-red-400 focus:ring-red-500/20"
                : "border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
            }`}
          />
          {hasNameError && (
            <div
              id="find-client-name-error"
              className="space-y-0.5 text-sm text-red-600"
            >
              {nameErrors.map((error, i) => (
                <p key={i}>{error}</p>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="find-client-phone"
            className="block text-sm font-medium text-slate-700"
          >
            {findClientsFields.phone.label}
          </label>
          <input
            id="find-client-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={findClientsFields.phone.maxLength}
            defaultValue={phone ?? ""}
            placeholder={findClientsFields.phone.placeholder}
            aria-invalid={hasPhoneError || undefined}
            aria-describedby={
              hasPhoneError ? "find-client-phone-error" : undefined
            }
            className={`${inputClass} ${
              hasPhoneError
                ? "border-red-300 focus:border-red-400 focus:ring-red-500/20"
                : "border-slate-300 focus:border-blue-500 focus:ring-blue-500/20"
            }`}
          />
          {hasPhoneError && (
            <div
              id="find-client-phone-error"
              className="space-y-0.5 text-sm text-red-600"
            >
              {phoneErrors.map((error, i) => (
                <p key={i}>{error}</p>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
          <Button type="submit">Найти</Button>
          <Link
            href="/dashboard/clients"
            scroll={false}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
          >
            <span aria-hidden="true">↺</span>
            Сбросить
          </Link>
        </div>
      </form>
    </div>
  );
};

export default FindClients;
