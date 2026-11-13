import type { Metadata } from "next";
import CreateClientsForm from "./CreateClientsForm";
import ListClients from "./ListClients";

export const metadata: Metadata = {
  title: "Клиенты",
};

const ClientsPage = () => {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Клиенты
        </h1>
        <p className="text-slate-600">
          Добавляйте клиентов и просматривайте список.
        </p>
      </header>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <CreateClientsForm />
        <ListClients />
      </div>
    </div>
  );
};

export default ClientsPage;
