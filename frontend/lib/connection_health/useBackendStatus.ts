import { healthApi } from '@/api/healthApi';
import { useQuery } from '@tanstack/react-query';



export function useBackendStatus() {
  return useQuery({
    queryKey: ['backend', 'health'],
    queryFn: () => healthApi.check(),
    // Проверяем каждые 30 секунд
    refetchInterval: 30000,
    // Не повторяем при ошибке слишком часто
    retry: 3,
    retryDelay: 2000,
  });
}

export function useDetailedBackendStatus() {
  return useQuery({
    queryKey: ['backend', 'health', 'detailed'],
    queryFn: () => healthApi.detailedCheck(),
    refetchInterval: 60000,
    enabled: process.env.NODE_ENV === 'development', // Только в dev режиме
  });
}