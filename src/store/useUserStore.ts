import { create } from "zustand";


export interface User {
  user_id: number;
  Institute_id: number;
  name: string;
  email: string;
  phoneNumber: string;
  imageUrl?: string | null;
  userRole: number;
}

interface UserState {
  token: string | null;
  role: string | null;
  user: User | null;
  loading: boolean;
}

interface UserActions {
  setToken: (token: string | null) => void;
  setRole: (role: string | null) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserState & UserActions>()((set) => ({
  token: localStorage.getItem("token"),
  role: localStorage.getItem("role"),
  user: null,
  loading: false,

  setToken: (token) => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
    set({ token });
  },
  setRole: (role) => {
    if (role) localStorage.setItem("role", role);
    else localStorage.removeItem("role");
    set({ role });
  },

  setUser: (user) => set({ user }),

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, user: null });
  },
}));
