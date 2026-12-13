import z from "zod";

import { MAX_PAGE } from "@/lib/constants";

export const pageSchema = z.coerce.number().int().min(1).max(MAX_PAGE).catch(1);
