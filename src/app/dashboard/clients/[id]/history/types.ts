import { Purchase, Session } from "@prisma/client";

export interface SchemaData {
  purchases: Purchase[];
  sessions: Session[];
}
export interface State {
  success: boolean;
  error: string | null;
  data: SchemaData | null;
}

export const initialStateHistory: State = {
  error: null,
  success: true,
  data: null,
};
