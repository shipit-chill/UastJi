import { pageSchema, tabSchema } from "@/schema/zod";
import { firstParams } from "../../../utils/firstParams";

export const parseHistoryQuery = (params: {
  [key: string]: string | string[] | undefined;
}) => {
  const { tab, page } = params;
  const currentPage = pageSchema.parse(Number(firstParams(page)) ?? 1);
  const parsedTab = tabSchema.parse(firstParams(tab));

  return {
    tab: parsedTab,
    page: currentPage,
  };
};
