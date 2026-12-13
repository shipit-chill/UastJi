import { notFound } from "next/navigation";

import { formattedDate } from "@/lib/date";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { getClientPageData } from "@/server/queries/clients";

import ClientInfo from "./components/ClientInfo";
import MembershipsSection from "./components/MembershipsSection";
import PurchasesSection from "./components/PurchasesSection";
import SessionsSection from "./components/SessionsSection";
import { SelectionProvider } from "./selection/SectionWrapper";

const ClientProfileData = async ({ id }: { id: string }) => {
  const user = await getCurrentUser();
  if (!user.success) {
    notFound();
  }

  const data = await getClientPageData(user.data.id, id);
  if (!data) {
    notFound();
  }

  const { client, memberships, sessionData, purchaseData } = data;
  const createdDate = formattedDate(client?.createdAt);

  return (
    <div className="space-y-4">
      <SelectionProvider>
        <ClientInfo client={client} createdDate={createdDate} />

        <MembershipsSection membership={memberships} clientId={id} />

        <div className="grid gap-4 lg:grid-cols-2">
          <SessionsSection sessionData={sessionData} clientId={id} />
          <PurchasesSection purchaseData={purchaseData} clientId={id} />
        </div>
      </SelectionProvider>
    </div>
  );
};

export default ClientProfileData;
