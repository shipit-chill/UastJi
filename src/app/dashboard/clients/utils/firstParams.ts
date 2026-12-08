export const firstParams = (v: string | string[] | undefined) =>
  Array.isArray(v)
    ? (v.find((item) => item.trim() !== "") ?? undefined)
    : v && v.length > 0
      ? v
      : undefined;
