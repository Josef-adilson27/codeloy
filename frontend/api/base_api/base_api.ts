import { toast } from "sonner";

const TOKEN_KEY = "codeloy_access_token";
const DEFAULT_TIMEOUT = 20_000;
const UPLOAD_TIMEOUT = 60_000;
const DEDUP_MS = 2_000;

const NO_REFRESH_AUTH_PATHS = [
  "/api/auth/login",
  "/api/auth/register",
  "/api/auth/refresh",
  "/api/auth/forgot-password",
  "/api/auth/reset-password",
  "/api/auth/verify-email",
];

const PUBLIC_PATHS = [
  "/",
  "/login",
  "/register",
  "/forgot_password",
  "/reset_password",
  "/for-employers",
  "/privacy_policy",
  "/blocked",
];

const STATUS_META: Record<number, [string, string]> = {
  400: ["Некорректный запрос", "Проверьте корректность введённых данных."],
  401: ["Ошибка авторизации", "Необходим повторный вход в аккаунт."],
  403: ["Доступ запрещён", "У вас недостаточно прав для этого действия."],
  404: ["Ничего не найдено", "Запрашиваемый ресурс отсутствует или удалён."],
  409: ["Конфликт данных", "Запись уже существует или состояние устарело."],
  413: ["Файл слишком большой", "Уменьшите размер файла и попробуйте снова."],
  422: ["Ошибка валидации", "Проверьте корректность введённых данных."],
  429: ["Слишком много запросов", "Подождите немного перед следующей попыткой."],
};

export type QueryParamValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number | boolean>;

export interface BaseApiRequestOptions extends RequestInit {
  timeoutMs?: number;
  silent?: boolean;
  skipAuthRefresh?: boolean;
  params?: Record<string, QueryParamValue>;
  responseType?: "json" | "text" | "blob";
  retries?: number;
}

export type RequestInterceptor = (
  url: string,
  init: RequestInit,
) => Promise<{ url?: string; init?: RequestInit } | void> | { url?: string; init?: RequestInit } | void;

export type ErrorListener = (error: ApiError) => void;

export class ApiError extends Error {
  readonly status: number;
  readonly endpoint: string;
  readonly method: string;
  readonly code?: string;
  readonly details?: string[];
  readonly isNetworkError: boolean;
  readonly isTimeout: boolean;
  toastShown = false;

  constructor(opts: {
    message: string;
    status: number;
    endpoint: string;
    method: string;
    code?: string;
    details?: string[];
    isNetworkError?: boolean;
    isTimeout?: boolean;
  }) {
    super(opts.message);
    this.name = "ApiError";
    this.status = opts.status;
    this.endpoint = opts.endpoint;
    this.method = opts.method;
    this.code = opts.code;
    this.details = opts.details;
    this.isNetworkError = Boolean(opts.isNetworkError);
    this.isTimeout = Boolean(opts.isTimeout);
  }
}

export const isApiError = (err: unknown): err is ApiError => err instanceof ApiError;

const getStatusMeta = (status: number): [string, string] =>
  STATUS_META[status] ??
  (status >= 500
    ? ["Ошибка сервера", "На сервере произошёл сбой. Попробуйте позже."]
    : [`Ошибка ${status}`, "Не удалось выполнить запрос."]);

function extractPayloadErrors(data: unknown): { message?: string; details?: string[]; code?: string } {
  if (!data || typeof data !== "object") return {};
  const obj = data as Record<string, unknown>;
  const code = typeof obj.code === "string" ? obj.code : undefined;

  const list = [
    ...(Array.isArray(obj.message) ? obj.message : [obj.message]),
    ...(Array.isArray(obj.errors) ? obj.errors : []),
    obj.detail,
    obj.error,
  ]
    .map((item) =>
      typeof item === "string"
        ? item.trim()
        : item && typeof item === "object" && typeof (item as { message?: unknown }).message === "string"
          ? (item as { message: string }).message.trim()
          : "",
    )
    .filter(Boolean);

  const unique = Array.from(new Set(list));
  return {
    message: unique.join(". ") || undefined,
    details: unique.length > 1 ? unique : undefined,
    code,
  };
}

function buildUrlWithParams(endpoint: string, params?: Record<string, QueryParamValue>): string {
  if (!params) return endpoint;
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v == null) continue;
    (Array.isArray(v) ? v : [v]).forEach((item) => sp.append(k, String(item)));
  }
  const qs = sp.toString();
  return qs ? `${endpoint}${endpoint.includes("?") ? "&" : "?"}${qs}` : endpoint;
}

function combineSignals(ext: AbortSignal | null | undefined, timeout: AbortSignal) {
  if (!ext) return { signal: timeout, cleanup: () => {} };
  if (typeof AbortSignal.any === "function") {
    return { signal: AbortSignal.any([ext, timeout]), cleanup: () => {} };
  }
  const ctrl = new AbortController();
  const onExt = () => ctrl.abort(ext.reason);
  const onTo = () => ctrl.abort(timeout.reason);
  if (ext.aborted) onExt();
  else if (timeout.aborted) onTo();
  else {
    ext.addEventListener("abort", onExt, { once: true });
    timeout.addEventListener("abort", onTo, { once: true });
  }
  return {
    signal: ctrl.signal,
    cleanup: () => {
      ext.removeEventListener("abort", onExt);
      timeout.removeEventListener("abort", onTo);
    },
  };
}

export class BaseApi {
  private readonly baseUrl: string;
  private memoryToken: string | null = null;
  private refreshPromise: Promise<boolean> | null = null;
  private isRedirecting = false;
  private readonly recentToasts = new Map<string, number>();
  private readonly interceptors: RequestInterceptor[] = [];
  private readonly errorListeners = new Set<ErrorListener>();

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl ?? (process.env.NEXT_PUBLIC_BACKEND_URL || "");
  }

  addRequestInterceptor(fn: RequestInterceptor) {
    this.interceptors.push(fn);
    return () => {
      const idx = this.interceptors.indexOf(fn);
      if (idx >= 0) this.interceptors.splice(idx, 1);
    };
  }

  onError(fn: ErrorListener) {
    this.errorListeners.add(fn);
    return () => {
      this.errorListeners.delete(fn);
    };
  }

  getAccessToken(): string | null {
    if (this.memoryToken) return this.memoryToken;
    try {
      return typeof window !== "undefined" ? window.sessionStorage.getItem(TOKEN_KEY) : null;
    } catch {
      return null;
    }
  }

  setAccessToken(token: string | null) {
    this.memoryToken = token;
    try {
      if (typeof window === "undefined") return;
      if (token) window.sessionStorage.setItem(TOKEN_KEY, token);
      else window.sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore storage restrictions inside sandboxed iframes
    }
  }

  private isAbort(err: unknown, signal?: AbortSignal | null): boolean {
    if (signal?.aborted) return true;
    const e = err as { name?: string; message?: string } | null;
    return Boolean(e && (e.name === "AbortError" || e.message?.toLowerCase().includes("aborted")));
  }

  private notifyError(err: ApiError, silent?: boolean) {
    this.errorListeners.forEach((fn) => {
      try {
        fn(err);
      } catch (e) {
        console.error("[BaseApi] Error listener failed:", e);
      }
    });
    if (silent || typeof window === "undefined") return;

    const [defaultTitle, defaultDesc] =
      err.code === "OFFLINE"
        ? ["Нет подключения к интернету", "Проверьте сеть и повторите попытку."]
        : err.isTimeout
          ? ["Превышено время ожидания", "Сервер не успел ответить. Попробуйте ещё раз."]
          : err.isNetworkError
            ? ["Сервер недоступен", err.message]
            : getStatusMeta(err.status);

    const description =
      err.details && err.details.length > 1
        ? err.details.map((d) => `• ${d}`).join("\n")
        : err.message && err.message !== defaultTitle
          ? err.message
          : defaultDesc;

    const key = `${err.status}:${err.code ?? ""}:${defaultTitle}:${description}`;
    const now = Date.now();
    for (const [k, ts] of this.recentToasts) {
      if (now - ts > DEDUP_MS) this.recentToasts.delete(k);
    }

    err.toastShown = true;
    if ((this.recentToasts.get(key) ?? 0) + DEDUP_MS > now) return;

    this.recentToasts.set(key, now);
    toast.error(defaultTitle, { id: `api-${key}`, description, duration: 5000 });
  }

  private buildNetworkError(raw: unknown, endpoint: string, method: string, isTimeout: boolean) {
    const offline = typeof navigator !== "undefined" && navigator.onLine === false;
    if (offline) {
      return new ApiError({
        message: "Нет подключения к интернету. Проверьте сеть и попробуйте снова.",
        status: 0,
        endpoint,
        method,
        code: "OFFLINE",
        isNetworkError: true,
      });
    }
    if (isTimeout) {
      return new ApiError({
        message: "Превышено время ожидания ответа от сервера.",
        status: 0,
        endpoint,
        method,
        code: "TIMEOUT",
        isNetworkError: true,
        isTimeout: true,
      });
    }
    const rawMsg = raw instanceof Error ? raw.message : "";
    const generic = !rawMsg || /failed to fetch|networkerror|load failed|fetch/i.test(rawMsg);
    return new ApiError({
      message: generic ? "Не удалось связаться с сервером. Попробуйте позже." : rawMsg,
      status: 0,
      endpoint,
      method,
      code: "NETWORK_ERROR",
      isNetworkError: true,
    });
  }

  private async parseHttpError(res: Response, endpoint: string, method: string, signal?: AbortSignal | null) {
    const [defaultTitle, defaultDesc] = getStatusMeta(res.status);
    let message = defaultTitle;
    let details: string[] | undefined;
    let code: string | undefined;

    try {
      const ct = res.headers.get("content-type") ?? "";
      if (ct.includes("application/json")) {
        const parsed = extractPayloadErrors(await res.json());
        if (parsed.message) message = parsed.message;
        details = parsed.details;
        code = parsed.code;
      } else {
        const text = (await res.text()).trim();
        const isHtml = /^<(?:!doctype|html)/i.test(text);
        message = text && !isHtml ? (text.length > 300 ? `${text.slice(0, 300)}...` : text) : defaultDesc;
      }
    } catch (e) {
      if (this.isAbort(e, signal)) throw e;
    }

    return new ApiError({ message, status: res.status, endpoint, method, code: code ?? `HTTP_${res.status}`, details });
  }

  async request<T>(endpoint: string, options: BaseApiRequestOptions = {}, isRetry = false): Promise<T> {
    const { timeoutMs, silent, skipAuthRefresh, params, responseType, retries = 0, ...fetchOpts } = options;
    const method = (fetchOpts.method ?? "GET").toUpperCase();
    const resolvedEndpoint = buildUrlWithParams(endpoint, params);
    const maxAttempts = Math.max(1, 1 + retries);

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      if (fetchOpts.signal?.aborted) {
        throw fetchOpts.signal.reason ?? new DOMException("Request aborted", "AbortError");
      }
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        const err = this.buildNetworkError(null, resolvedEndpoint, method, false);
        this.notifyError(err, silent);
        throw err;
      }

      const headers = new Headers(fetchOpts.headers);
      const token = this.getAccessToken();
      if (token && !headers.has("Authorization")) headers.set("Authorization", `Bearer ${token}`);
      if (fetchOpts.body instanceof FormData) headers.delete("Content-Type");
      else if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");

      let url = `${this.baseUrl}${resolvedEndpoint}`;
      let init: RequestInit = { ...fetchOpts, method, credentials: "include", headers };
      for (const fn of this.interceptors) {
        const next = await fn(url, init);
        if (next?.url) url = next.url;
        if (next?.init) init = next.init;
      }

      const ms = timeoutMs ?? (fetchOpts.body instanceof FormData ? UPLOAD_TIMEOUT : DEFAULT_TIMEOUT);
      const timeoutCtrl = new AbortController();
      let timedOut = false;
      const timer = ms > 0 ? setTimeout(() => { timedOut = true; timeoutCtrl.abort(); }, ms) : null;
      const { signal, cleanup } = combineSignals(fetchOpts.signal, timeoutCtrl.signal);

      let response: Response;
      try {
        response = await fetch(url, { ...init, signal });
      } catch (err) {
        if (!timedOut && this.isAbort(err, fetchOpts.signal)) throw err;
        const apiErr = this.buildNetworkError(err, resolvedEndpoint, method, timedOut);
        if (attempt < maxAttempts && (method === "GET" || method === "HEAD")) {
          await new Promise((r) => setTimeout(r, 300 * attempt));
          continue;
        }
        console.error(`[BaseApi] ${method} ${resolvedEndpoint}:`, apiErr.message);
        this.notifyError(apiErr, silent);
        throw apiErr;
      } finally {
        if (timer) clearTimeout(timer);
        cleanup();
      }

      const nextToken = response.headers.get("x-access-token");
      if (nextToken) this.setAccessToken(nextToken);
      if (resolvedEndpoint.includes("/api/auth/logout") && response.ok) this.setAccessToken(null);

      const cleanPath = resolvedEndpoint.split("?")[0];
      const noRefresh = skipAuthRefresh || NO_REFRESH_AUTH_PATHS.some((p) => cleanPath === p || cleanPath.startsWith(`${p}/`));

      if (response.status === 401 && !isRetry && !noRefresh) {
        const refreshed = await this.refreshAccessToken();
        if (fetchOpts.signal?.aborted) {
          throw fetchOpts.signal.reason ?? new DOMException("Request aborted", "AbortError");
        }
        if (refreshed) return this.request<T>(endpoint, options, true);

        this.setAccessToken(null);
        const sessionErr = new ApiError({
          message: "Сессия истекла (Не авторизован). Требуется повторный вход.",
          status: 401,
          endpoint: resolvedEndpoint,
          method,
          code: "SESSION_EXPIRED",
        });
        this.notifyError(sessionErr, silent);
        this.redirectToLogin();
        throw sessionErr;
      }

      if (!response.ok) {
        const apiErr = await this.parseHttpError(response, resolvedEndpoint, method, fetchOpts.signal);
        if (attempt < maxAttempts && (method === "GET" || method === "HEAD") && [502, 503, 504].includes(apiErr.status)) {
          await new Promise((r) => setTimeout(r, 300 * attempt));
          continue;
        }
        console.error(`[BaseApi] ${method} ${resolvedEndpoint} (${response.status}):`, apiErr.message);
        this.notifyError(apiErr, silent);
        throw apiErr;
      }

      if (response.status === 204) return null as T;

      try {
        if (responseType === "blob") return (await response.blob()) as unknown as T;
        const text = await response.text();
        if (!text) return null as T;
        if (responseType === "text") return text as unknown as T;
        try {
          return JSON.parse(text) as T;
        } catch {
          return text as unknown as T;
        }
      } catch (err) {
        if (this.isAbort(err, fetchOpts.signal)) throw err;
        const apiErr = this.buildNetworkError(err, resolvedEndpoint, method, false);
        this.notifyError(apiErr, silent);
        throw apiErr;
      }
    }

    throw new ApiError({ message: "Не удалось выполнить запрос", status: 0, endpoint: resolvedEndpoint, method });
  }

  get = <T>(url: string, opts?: BaseApiRequestOptions) => this.request<T>(url, { ...opts, method: "GET" });
  post = <T>(url: string, body?: unknown, opts?: BaseApiRequestOptions) => this.request<T>(url, { ...opts, method: "POST", body: this.serialize(body) });
  put = <T>(url: string, body?: unknown, opts?: BaseApiRequestOptions) => this.request<T>(url, { ...opts, method: "PUT", body: this.serialize(body) });
  patch = <T>(url: string, body?: unknown, opts?: BaseApiRequestOptions) => this.request<T>(url, { ...opts, method: "PATCH", body: this.serialize(body) });
  delete = <T>(url: string, opts?: BaseApiRequestOptions) => this.request<T>(url, { ...opts, method: "DELETE" });

  private serialize(body: unknown): BodyInit | undefined {
    if (body == null) return undefined;
    if (typeof body === "string" || body instanceof FormData || body instanceof Blob || body instanceof URLSearchParams || body instanceof ArrayBuffer) {
      return body;
    }
    return JSON.stringify(body);
  }

  private refreshAccessToken = (): Promise<boolean> => {
    if (!this.refreshPromise) {
      this.refreshPromise = fetch(`${this.baseUrl}/api/auth/refresh`, {
        method: "POST",
        credentials: "include",
      })
        .then((res) => {
          const next = res.headers.get("x-access-token");
          if (next) this.setAccessToken(next);
          return res.ok;
        })
        .catch(() => false)
        .finally(() => {
          this.refreshPromise = null;
        });
    }
    return this.refreshPromise;
  };

  private redirectToLogin = () => {
    if (typeof window === "undefined" || this.isRedirecting) return;
    const path = window.location.pathname;
    if (PUBLIC_PATHS.some((p) => path === p || (p !== "/" && path.startsWith(`${p}/`)))) return;
    this.isRedirecting = true;
    window.location.href = "/login";
  };
}

export const baseApi = new BaseApi();