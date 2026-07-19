import { create } from 'zustand';
import type { User } from '../types/auth';

interface AuthState {
  user: User | null;
  permissions: string[];
  setSession: (user: User, permissions: string[]) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  permissions: [],
  setSession: (user, permissions) => set({ user, permissions }),
  clearSession: () => set({ user: null, permissions: [] }),
}));
