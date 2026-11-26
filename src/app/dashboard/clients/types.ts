import { Client } from "@prisma/client";

export type CreateClientsFieldErrors = {
  phone?: string[];
  name?: string[];
};

export type FindClientFieldErrors = CreateClientsFieldErrors;

export type CreateClientsState = {
  success: boolean;
  error: string | null;
  fieldErrors: CreateClientsFieldErrors;
};

export type FindClientsState = Omit<CreateClientsState, "fieldErrors"> & {
  fieldErrors: FindClientFieldErrors;
  data: Client[];
};
export const initialCreateClientsState: CreateClientsState = {
  success: true,
  error: null,
  fieldErrors: {},
};

export const initialFindClientsState: FindClientsState = {
  success: true,
  error: null,
  fieldErrors: {},
  data: [],
};
