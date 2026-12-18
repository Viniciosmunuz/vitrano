import type { FieldErrors } from '@/lib/validation';

export type ActionState = {
  ok: boolean;
  message?: string;
  errors?: FieldErrors;
};

export const initialActionState: ActionState = { ok: false };
