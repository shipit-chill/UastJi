import { Suspense } from "react";
import Clients from "./Clients";

const ListClients = async () => {
  return (
    <ul className="flex flex-col gap-10 overflow-y-auto max-h-80">
      <Suspense fallback={"Загрузка списка клиентов...."}>
        <Clients />
      </Suspense>
    </ul>
  );
};

export default ListClients;
