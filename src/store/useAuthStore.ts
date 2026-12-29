import * as Crypto from 'expo-crypto';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { mmkvStorage } from './storage';
import type { User } from '@/types';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface AuthState {
  users: User[];
  userId: string | null;
  status: Status;
  error: string | null;
}

interface AuthActions {
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

function hashPassword(password: string, salt: string): Promise<string> {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, salt + password);
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      users: [],
      userId: null,
      status: 'idle',
      error: null,

      register: async (name, email, password) => {
        set({ status: 'loading', error: null });
        const cleanEmail = email.trim().toLowerCase();
        try {
          const salt = Crypto.randomUUID();
          const passwordHash = await hashPassword(password, salt);
          if (get().users.some((u) => u.email === cleanEmail)) {
            set({ status: 'error', error: 'Cet email est déjà utilisé.' });
            return;
          }
          const user: User = { id: Crypto.randomUUID(), name: name.trim(), email: cleanEmail, passwordHash, salt };
          set({ users: [...get().users, user], userId: user.id, status: 'success' });
        } catch {
          set({ status: 'error', error: 'Inscription impossible. Réessayez.' });
        }
      },

      login: async (email, password) => {
        set({ status: 'loading', error: null });
        const cleanEmail = email.trim().toLowerCase();
        const user = get().users.find((u) => u.email === cleanEmail);
        try {
          if (user && (await hashPassword(password, user.salt)) === user.passwordHash) {
            set({ userId: user.id, status: 'success' });
          } else {
            set({ status: 'error', error: 'Identifiants incorrects.' });
          }
        } catch {
          set({ status: 'error', error: 'Connexion impossible. Réessayez.' });
        }
      },

      logout: () => set({ userId: null, status: 'idle', error: null }),
      clearError: () => set({ status: 'idle', error: null }),
    }),
    {
      name: 'auth',
      storage: mmkvStorage,
      partialize: (state) => ({ users: state.users, userId: state.userId }),
    },
  ),
);

export const useCurrentUser = () => useAuthStore((s) => s.users.find((u) => u.id === s.userId));
