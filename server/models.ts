import type { Customer } from '../shared/types.js';
export interface UserRow extends Customer {
  password: string;
  recovery: string;
}
export interface UploadRow {
  id: string;
  name: string;
  sessionId: string;
  userId: string | null;
}
export interface OrderRow {
  id: string;
  payload: string;
  sessionId: string;
  userId: string | null;
}
declare global {
  namespace Express {
    interface Request {
      session: { id: string; userId: string | null; expires: number };
      user?: UserRow;
    }
  }
}
