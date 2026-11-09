export type RegistrationFieldErrors = {
  email?: string[];
  password?: string[];
};

export type RegistrationState = {
  success: boolean;
  error: string | null;
  fieldErrors: RegistrationFieldErrors;
};

export const initialRegistrationState: RegistrationState = {
  success: true,
  error: null,
  fieldErrors: {},
};
