import { requireUser } from "@/lib/requireUser";
import prisma from "~/lib/prisma";

const Clients = async () => {
  const {data,success} = await requireUser();
  if (data === null || data.id === null) return null;

  const listClients = await prisma.client.findMany({
    where: { ownerId: data?.id },
  });
  return (
    <>
      {listClients?.map((item) => {
        const formattedDate = item.createdAt
          ? new Date(item.createdAt).toLocaleDateString("ru-RU", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "Неизвестно";
        return (
          <li key={item?.id}>
            <p>{item.name}</p>
            <p>{item.phone}</p>
            <p>{formattedDate}</p>
            <p>{item.ownerId}</p>
          </li>
        );
      })}

      {listClients.length === 0 && (
        <li>
          <p>У вас нету клиентов.</p>
        </li>
      )}
    </>
  );
};

export default Clients;
