import { useAuthStore } from '@/stores/auth';
import { api } from '@/utils/api';

export const initializeAuth = async () => {
  const { validateToken } = useAuthStore.getState();
  await validateToken();
};

// Initialize auth immediately when the module loads
export const initializeAuthSync = () => {
  const { token } = useAuthStore.getState();
  if (token) {
    api.setToken(token);
  }
};
