import { requireUser } from "@/lib/requireUser";

const UserData = async () => {
  const {data,success} = await requireUser();
  if (!success) return null;

  const formattedDate = data?.createdAt
    ? new Date(data?.createdAt).toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Неизвестно";
  return (
    <>
      <p className="text-3xl font-bold tracking-wide text-slate-900">
        {data?.email}
      </p>
      <p className="text-3xl font-bold tracking-wide text-slate-900">
        {data?.name}
      </p>
      <p className="text-3xl font-bold tracking-wide text-slate-900">
        {formattedDate}
      </p>
    </>
  );
};

export default UserData;
