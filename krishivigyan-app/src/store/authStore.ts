import { create } from 'zustand';

interface User { name: string; email: string; phone?: string; district?: string; role?: string }

interface AuthState {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: localStorage.getItem('krishi_user') ? JSON.parse(localStorage.getItem('krishi_user')!) : null,
  token: localStorage.getItem('krishi_token'),
  login: (user, token) => {
    localStorage.setItem('krishi_user', JSON.stringify(user));
    localStorage.setItem('krishi_token', token);
    set({ user, token });
  },
  logout: () => {
    localStorage.removeItem('krishi_user');
    localStorage.removeItem('krishi_token');
    set({ user: null, token: null });
  },
  setUser: (user) => {
    localStorage.setItem('krishi_user', JSON.stringify(user));
    set({ user });
  },
}));
