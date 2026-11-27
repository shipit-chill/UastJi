import getData from "./utils/getData";
import { notFound } from "next/navigation";
import { formattedDate } from "@/app/utils/date";
import ClientInfo from "./components/ClientInfo";
import MembershipsSection from "./components/MembershipsSection";
import SessionsSection from "./components/SessionsSection";
import PurchasesSection from "./components/PurchasesSection";
import { SelectionProvider } from "./provider/SectionWrapper";

const UserData = async ({ id }: { id: string }) => {
  const { data, success } = await getData(id);
  if (!success) {
    notFound();
  }

  if (!data) {
    notFound();
  }

  const { client, membership, sessionData, purchaseData } = data;
  const createdDate = formattedDate(client?.createdAt);

  return (
    <div className="space-y-6">
      <SelectionProvider>
        <ClientInfo client={client} createdDate={createdDate} />

        <MembershipsSection membership={membership} clientId={id} />

        <div className="grid gap-6 lg:grid-cols-2">
          <SessionsSection sessionData={sessionData} clientId={id} />
          <PurchasesSection purchaseData={purchaseData} clientId={id}/>
        </div>
      </SelectionProvider>
    </div>
  );
};

export default UserData;
