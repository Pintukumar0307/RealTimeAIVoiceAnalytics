import { create } from "zustand";
import type { Role, User } from "../../../types";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  setSession: (user: User, token: string) => void;
  clearSession: () => void;
}

const token = localStorage.getItem("access_token");

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: token,
  setSession: (user, accessToken) => {
    localStorage.setItem("access_token", accessToken);
    set({ user, accessToken });
  },
  clearSession: () => {
    localStorage.removeItem("access_token");
    set({ user: null, accessToken: null });
  }
}));

export const canAccess = (role: Role | undefined, roles: Role[]) => !!role && roles.includes(role);
