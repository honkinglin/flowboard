import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User, LoginFormData, RegisterFormData } from '@/types';
import { api } from '@/utils/api';

interface AuthStore extends AuthState {
  // Actions
  login: (data: LoginFormData) => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      // Actions
      login: async (data: LoginFormData) => {
        set({ isLoading: true });
        try {
          const response = await api.post<{ user: User; token: string }>('/auth/login', data);
          const { user, token } = response;
          
          // Set token in API client
          api.setToken(token);
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            isLoading: false,
          });
          throw error;
        }
      },

      register: async (data: RegisterFormData) => {
        set({ isLoading: true });
        try {
          // Remove confirmPassword before sending to API
          const { confirmPassword, ...registerData } = data;
          const response = await api.post<{ user: User; token: string }>('/auth/register', registerData);
          const { user, token } = response;
          
          // Set token in API client
          api.setToken(token);
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            isLoading: false,
          });
          throw error;
        }
      },

      logout: () => {
        // Clear token from API client
        api.setToken(null);
        
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      setUser: (user: User | null) => {
        set({
          user,
          isAuthenticated: !!user,
        });
      },

      setToken: (token: string | null) => {
        // Set token in API client
        api.setToken(token);
        
        set({
          token,
          isAuthenticated: !!token,
        });
      },

      clearError: () => {
        set({});
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
