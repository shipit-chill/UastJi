import Link from "next/link";

import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";

export default function ClientNotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-16 text-center sm:py-24">
      <span className="grid h-16 w-16 place-items-center rounded-[var(--u-radius-xl)] bg-[var(--u-color-brand-soft)] text-[var(--u-color-brand)]">
        <Icon name="users" size={28} />
      </span>

      <p className="u-eyebrow mt-6">{clientsContent.notFound.kicker}</p>
      <h1 className="u-page-title mt-2">
        {clientsContent.notFound.clientTitle}
      </h1>
      <p className="u-lead mt-3 max-w-md">
        {clientsContent.notFound.description}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/dashboard/clients"
          className="u-btn u-btn--primary u-btn--lg"
        >
          {clientsContent.profile.back}
        </Link>
        <Link href="/dashboard" className="u-btn u-btn--secondary u-btn--lg">
          {clientsContent.notFound.dashboard}
        </Link>
      </div>
    </div>
  );
}
