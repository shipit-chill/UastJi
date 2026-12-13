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

export const initialCreateClientsState: CreateClientsState = {
  success: true,
  error: null,
  fieldErrors: {},
};
