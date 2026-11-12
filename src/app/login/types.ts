export type LoginFieldErrors = {
  email?: string[];
  password?: string[];
};

export type LoginState = {
  success: boolean;
  error: string | null;
  fieldErrors: LoginFieldErrors;
};

export const initialLoginState: LoginState = {
  success: true,
  error: null,
  fieldErrors: {},
};
