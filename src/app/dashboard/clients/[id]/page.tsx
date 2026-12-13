import type { Metadata } from "next";
import Link from "next/link";

import { Icon } from "@/app/components/ui/Icon";
import { clients as clientsContent } from "@/content/clients";

import { UserCard } from "./UserCard";

export const instant = false;

export const metadata: Metadata = {
  title: clientsContent.meta.profileTitle,
};

interface IProps {
  params: Promise<{ id: string }>;
}

const UserPage = async ({ params }: IProps) => {
  const { id } = await params;

  return (
    <>
      <header className="u-page-head">
        <div className="u-page-head__text">
          <Link href="/dashboard/clients" className="u-back">
            <Icon name="arrow-left" size={15} />
            {clientsContent.profile.back}
          </Link>
          <p className="u-eyebrow mt-1">{clientsContent.profile.kicker}</p>
          <h1 className="u-page-title">{clientsContent.profile.title}</h1>
          <p className="u-lead">{clientsContent.profile.lead}</p>
        </div>
      </header>

      <div className="mt-6">
        <UserCard id={id} />
      </div>
    </>
  );
};

export default UserPage;
