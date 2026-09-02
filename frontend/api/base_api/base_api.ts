// lib/api/base-api.ts
import { toast } from 'sonner';

class BaseApi {
  private readonly baseUrl: string | undefined;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  }

  private refreshPromise: Promise<boolean> | null = null;

  async request<T>(
    endpoint: string,
    options: RequestInit = {},
    isRetry = false,
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    // ✅ Правильная обработка заголовков
    const headers: Record<string, string> = {};

    // Копируем существующие заголовки
    if (options.headers) {
      Object.assign(headers, options.headers);
    }

    // ✅ Для FormData удаляем Content-Type (браузер установит сам)
    if (options.body instanceof FormData) {
      delete headers['Content-Type'];
    } else if (!headers['Content-Type']) {
      // Для остальных запросов добавляем JSON
      headers['Content-Type'] = 'application/json';
    }

    let response: Response;

    try {
      response = await fetch(url, {
        ...options,
        credentials: 'include',
        headers,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Неизвестная ошибка';
      toast.error(errorMessage);
      console.error(errorMessage);
      throw error;
    }

    // Обработка 401
    if (response.status === 401 && !isRetry) {
      const refreshed = await this.refreshAccessToken();

      if (refreshed) {
        return this.request<T>(endpoint, options, true);
      }

      this.redirectToLogin();
      throw new Error('Сессия истекла, требуется повторный вход');
    }

    // ✅ Читаем ответ ТОЛЬКО ОДИН РАЗ
    if (!response.ok) {
      let errorMessage = `Ошибка ${response.status}`;
      
      try {
        const contentType = response.headers.get('content-type');
        if (contentType?.includes('application/json')) {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } else {
          // Для FormData ответ может быть текстом
          const text = await response.text();
          if (text) errorMessage = text;
        }
      } catch {
        // Игнорируем ошибки парсинга
      }
      
      console.log(errorMessage);
      toast.error(errorMessage);
      throw new Error(errorMessage);
    }

    if (response.status === 204) {
      return null as T;
    }

    // ✅ Парсим ответ ОДИН РАЗ
    const text = await response.text();

    if (!text) {
      return null as T;
    }

    try {
      return JSON.parse(text) as T;
    } catch {
      return text as unknown as T;
    }
  }

  private refreshAccessToken = (): Promise<boolean> => {
    if (!this.refreshPromise) {
      this.refreshPromise = fetch(`${this.baseUrl}/api/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      })
        .then((res) => res.ok)
        .catch(() => false)
        .finally(() => {
          this.refreshPromise = null;
        });
    }

    return this.refreshPromise;
  };

  private redirectToLogin = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  };
}

export const baseApi = new BaseApi();