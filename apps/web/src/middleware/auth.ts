import { useAuthStore } from '@/stores/auth';
import { api } from '@/utils/api';
import { User } from '@flowboard/types';

export const initializeAuth = async () => {
  const { setUser, setToken, token } = useAuthStore.getState();

  // If we have a token, try to validate it
  if (token) {
    try {
      api.setToken(token);
      const user = await api.get<User>('/auth/me');
      setUser(user);
    } catch (error: any) {
      // Token is invalid, clear it
      setToken(null);
      setUser(null);
    }
  }
};

// Initialize auth immediately when the module loads
export const initializeAuthSync = () => {
  const { token } = useAuthStore.getState();
  if (token) {
    api.setToken(token);
  }
};
