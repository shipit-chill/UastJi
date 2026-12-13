import type { Metadata } from "next";

import UniversalForm from "@/app/components/UniversalForm/UniversalForm";
import { Card } from "@/components/ui/Card";
import { clients as clientsContent } from "@/content/clients";

import ListClients from "./ListClients";
import { createClient } from "./actions";
import { createClientFields } from "./fields";
import { initialCreateClientsState } from "./types";
import { parseClientsQuery } from "./utils/searchParams";

export const instant = false;

export const metadata: Metadata = {
  title: clientsContent.meta.listTitle,
};

const ClientsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const resolvedParams = await searchParams;

  const name = resolvedParams.name;
  const phone = resolvedParams.phone;
  const page = resolvedParams.page;

  const result = parseClientsQuery({ name, phone, page });

  return (
    <>
      <header className="u-page-head">
        <div className="u-page-head__text">
          <p className="u-eyebrow">UastJi</p>
          <h1 className="u-page-title">{clientsContent.list.title}</h1>
          <p className="u-lead">{clientsContent.list.lead}</p>
        </div>
      </header>

      <div className="mt-6 grid items-start gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <Card className="u-card--pad">
          <header>
            <h2 className="u-h3">{clientsContent.list.create.title}</h2>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-[var(--u-color-subtle)]">
              {clientsContent.list.create.subtitle}
            </p>
          </header>

          <UniversalForm
            action={createClient}
            initialState={initialCreateClientsState}
            fields={createClientFields}
            submitLabel={clientsContent.list.create.submit}
            pendingLabel={clientsContent.list.create.pending}
            className="mt-5 space-y-4"
          />

          <p className="u-hint mt-3 text-center">
            {clientsContent.list.create.note}
          </p>
        </Card>

        <ListClients searchParamsResult={result} />
      </div>
    </>
  );
};

export default ClientsPage;
