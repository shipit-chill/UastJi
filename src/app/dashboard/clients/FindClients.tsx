import Link from "next/link";

import Button from "@/app/components/Button";
import { Icon } from "@/app/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { clients as clientsContent } from "@/content/clients";

import { findClientsFields } from "./fields";
import { ParseResult } from "./utils/searchParams";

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
    <div className="border-b border-[var(--u-color-line-soft)] bg-[var(--u-color-raised)] px-4 py-4 sm:px-5">
      <form
        method="get"
        action="/dashboard/clients"
        key={"form-get-/dashboard/clients"}
        className="grid gap-3 sm:grid-cols-2"
      >
        <div className="u-field">
          <label htmlFor="find-client-name" className="u-label">
            {findClientsFields.name.label}
          </label>
          <Input
            id="find-client-name"
            name="name"
            type="search"
            defaultValue={name ?? ""}
            placeholder={findClientsFields.name.placeholder}
            invalid={hasNameError}
            aria-describedby={
              hasNameError ? "find-client-name-error" : undefined
            }
          />
          {hasNameError && (
            <div id="find-client-name-error" className="u-error">
              {nameErrors.map((error, i) => (
                <p key={i}>{error}</p>
              ))}
            </div>
          )}
        </div>

        <div className="u-field">
          <label htmlFor="find-client-phone" className="u-label">
            {findClientsFields.phone.label}
          </label>
          <Input
            id="find-client-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={findClientsFields.phone.maxLength}
            defaultValue={phone ?? ""}
            placeholder={findClientsFields.phone.placeholder}
            invalid={hasPhoneError}
            aria-describedby={
              hasPhoneError ? "find-client-phone-error" : undefined
            }
          />
          {hasPhoneError && (
            <div id="find-client-phone-error" className="u-error">
              {phoneErrors.map((error, i) => (
                <p key={i}>{error}</p>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
          <Button type="submit" size="sm">
            <Icon name="search" size={15} />
            {clientsContent.list.all.find}
          </Button>
          <Link
            href="/dashboard/clients"
            scroll={false}
            className="u-btn u-btn--ghost u-btn--sm"
          >
            <span aria-hidden="true">↺</span>
            {clientsContent.list.all.reset}
          </Link>
        </div>
      </form>
    </div>
  );
};

export default FindClients;
