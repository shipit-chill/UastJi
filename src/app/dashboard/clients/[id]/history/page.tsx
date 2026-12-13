import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";

import { DataClientHistory } from "./DataClientHistory";
import { getHistoryPage } from "./utils/getHistoryPage";
import { parseHistoryQuery } from "./utils/parseHistoryQuery";

export const metadata: Metadata = {
  title: clientsContent.meta.historyTitle,
};

interface IProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const ClientHistoryPage = async ({ params, searchParams }: IProps) => {
  const { id } = await params;
  const { page, tab } = parseHistoryQuery({
    ...(await searchParams),
  });
  const kind = tab === "sessions" || tab === "purchase" ? tab : undefined;
  const result = await getHistoryPage({ page, tab: kind, clientId: id });
  if (!result.success || !id) notFound();

  return (
    <>
      <header className="u-page-head">
        <div className="u-page-head__text">
          <Link href={`/dashboard/clients/${id}`} className="u-back">
            <Icon name="arrow-left" size={15} />
            {clientsContent.history.back}
          </Link>
          <p className="u-eyebrow mt-1">{clientsContent.profile.kicker}</p>
          <h1 className="u-page-title">{clientsContent.history.title}</h1>
          <p className="u-lead">{clientsContent.history.lead}</p>
        </div>
      </header>

      <div className="mt-6">
        <DataClientHistory result={result} tab={kind} page={page} id={id} />
      </div>
    </>
  );
};

export default ClientHistoryPage;
