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
  validateToken: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      isInitializing: false, // Add flag to prevent concurrent initialization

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
          isInitializing: false,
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

      validateToken: async () => {
        const state = get();
        
        // Prevent concurrent initialization
        if (state.isInitializing) {
          return;
        }
        
        // If we already have a user and token, don't validate again
        if (state.user && state.token) {
          return;
        }
        
        // If we have a token, try to validate it
        if (state.token) {
          set({ isInitializing: true });
          try {
            api.setToken(state.token);
            const user = await api.get<User>('/auth/me');
            set({
              user,
              isAuthenticated: true,
              isInitializing: false,
            });
          } catch (error: any) {
            // Token is invalid, clear it
            api.setToken(null);
            set({
              user: null,
              token: null,
              isAuthenticated: false,
              isInitializing: false,
            });
          }
        } else {
          set({ isInitializing: false });
        }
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
