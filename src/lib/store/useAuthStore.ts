import { create } from "zustand";

export interface AuthUser {
    id: number;
    fullName: string;
    telephone: string;
    email: string;
    role: "CLIENTE" | "ADMIN";
    points: number;
    welcomePoints: number;
    alert: boolean;
}

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  setLoading: (isLoading) => set({ isLoading }),
  clearAuth: () => set({ user: null, isLoading: false }),
}));