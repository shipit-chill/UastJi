export const formattedDate = (item: Date | undefined) => {
  return item
    ? new Date(item).toLocaleDateString("ru-RU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Неизвестно";
};
