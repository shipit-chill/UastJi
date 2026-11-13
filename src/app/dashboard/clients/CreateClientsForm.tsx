"use client";
import { useEffect, useActionState } from "react";
import { initialCreateClientsState } from "./types";
import { createClient } from "./actions";
import Button from "@/app/components/Button";
import { useErrorNotifications } from "@/app/components/NotificationProvider";

const CreateClientsForm = () => {
  const [state, formAction, isPending] = useActionState(
    createClient,
    initialCreateClientsState,
  );
  const { showError } = useErrorNotifications();

  useEffect(() => {
    if (!state.success) {
      showError(state.error);
    }
  }, [state, showError]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header>
        <h2 className="text-lg font-semibold text-slate-900">Новый клиент</h2>
        <p className="mt-1 text-sm text-slate-500">
          Заполните имя. Телефон можно добавить позже.
        </p>
      </header>

      <form className="mt-5 space-y-4" action={formAction} noValidate>
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-700"
          >
            Имя
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Имя клиента"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          {state.fieldErrors.name && (
            <div id="name-error" className="space-y-0.5 text-sm text-red-600">
              {state.fieldErrors.name.map((item, i) => {
                return <p key={i}>{item}</p>;
              })}
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-slate-700"
          >
            Телефон{" "}
            <span className="font-normal text-slate-400">(необязательно)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="text"
            placeholder="Номер телефона клиента"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          {state.fieldErrors.phone && (
            <div id="phone-error" className="space-y-0.5 text-sm text-red-600">
              {state.fieldErrors.phone.map((item, i) => {
                return <p key={i}>{item}</p>;
              })}
            </div>
          )}
        </div>

        <Button type="submit" fullWidth loading={isPending}>
          Записать
        </Button>
      </form>
    </section>
  );
};

export default CreateClientsForm;
