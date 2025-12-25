import { create } from "zustand";
import { RegisterPayLoad, LoginPayload, AuthResponse } from "../src/types/auth";
import api from "../src/lib/api";
import { persist } from "zustand/middleware";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;

  register: (data: RegisterPayLoad) => Promise<void>;
  login: (data: LoginPayload) => Promise<void>;
  logout: () => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      register: async (data) => {
        await api.post("register/", data);
      },

      login: async (data) => {
        const response = await api.post<AuthResponse>("token/", data);
        set({
          accessToken: response.data.access,
          refreshToken: response.data.refresh,
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);

export default useAuthStore;
