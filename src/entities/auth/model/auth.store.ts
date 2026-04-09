import { create } from "zustand";

interface AuthState {
  accessToken: string | undefined;
}

interface AuthActions {
  setAccessToken: (accessToken: string | undefined) => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set) => ({
  accessToken: undefined,
  setAccessToken: (accessToken) => set({ accessToken }),
}));
