import { create } from "zustand";

type SessionState = {
  tenantId?: string;
  userId?: string;
  setSession: (tenantId: string, userId: string) => void;
  clearSession: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  tenantId: undefined,
  userId: undefined,
  setSession: (tenantId, userId) => set({ tenantId, userId }),
  clearSession: () => set({ tenantId: undefined, userId: undefined })
}));

