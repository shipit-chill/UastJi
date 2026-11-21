"use client";

import { notFound, useParams } from "next/navigation";
import DataClientHistory from "./DataClientHistory";

const ClientHistory = () => {
  const params = useParams<{ id: string }>();
  const { id } = params;
  if (!id) notFound();

  return (
    <div>
      <DataClientHistory id={id} />
    </div>
  );
};

export default ClientHistory;
