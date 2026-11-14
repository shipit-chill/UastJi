import type { Metadata } from "next";
import UniversalForm from "@/app/components/UniversalForm";
import { createClient } from "./actions";
import { createClientFields } from "./fields";
import ListClients from "./ListClients";
import { initialCreateClientsState } from "./types";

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
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <header>
            <h2 className="text-lg font-semibold text-slate-900">
              Новый клиент
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Заполните имя. Телефон можно добавить позже.
            </p>
          </header>

          <UniversalForm
            action={createClient}
            initialState={initialCreateClientsState}
            fields={createClientFields}
            submitLabel="Записать"
            className="mt-5 space-y-4"
          />
        </section>

        <ListClients />
      </div>
    </div>
  );
};

export default ClientsPage;
