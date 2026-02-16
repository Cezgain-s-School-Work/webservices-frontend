import { apiClient } from '@/lib/api-client';
import type { CreateBuildRequest } from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export function useSummoner(gameName: string, tagLine: string) {
  return useQuery({
    queryKey: ['summoner', gameName, tagLine],
    queryFn: () => apiClient.getSummoner(gameName, tagLine),
    enabled: !!(gameName && tagLine),
  });
}

export function useMatchHistory(puuid: string) {
  return useQuery({
    queryKey: ['matches', puuid],
    queryFn: () => apiClient.getMatchHistory(puuid),
    enabled: !!puuid,
  });
}

export function useBuilds() {
  return useQuery({
    queryKey: ['builds'],
    queryFn: () => apiClient.getBuilds(),
  });
}

export function useBuild(id: number) {
  return useQuery({
    queryKey: ['build', id],
    queryFn: () => apiClient.getBuild(id),
    enabled: !!id,
  });
}

export function useCreateBuild() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (build: CreateBuildRequest) => apiClient.createBuild(build),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['builds'] });
    },
  });
}

export function useUpdateBuild(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (build: Partial<CreateBuildRequest>) => apiClient.updateBuild(id, build),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['builds'] });
      queryClient.invalidateQueries({ queryKey: ['build', id] });
    },
  });
}

export function useDeleteBuild() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => apiClient.deleteBuild(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['builds'] });
    },
  });
}
