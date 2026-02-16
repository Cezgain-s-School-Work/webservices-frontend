import { apiClient } from '@/lib/api-client';
import { useAuthStore } from '@/lib/store';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useRegister() {
  return useMutation({
    mutationFn: ({ name, email, password }: { name: string; email: string; password: string }) =>
      apiClient.register(name, email, password),
    onSuccess: (data) => {
      const { user, token } = data;
      useAuthStore.getState().setAuth(user, token);
      apiClient.setToken(token);
    },
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => apiClient.login(email, password),
    onSuccess: (data) => {
      const { user, token } = data;
      useAuthStore.getState().setAuth(user, token);
      apiClient.setToken(token);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => apiClient.logout(),
    onSuccess: () => {
      useAuthStore.getState().clearAuth();
      queryClient.clear();
    },
  });
}
