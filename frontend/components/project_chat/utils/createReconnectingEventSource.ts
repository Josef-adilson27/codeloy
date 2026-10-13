interface ReconnectingEventSourceOptions {
  url: string;
  withCredentials?: boolean;
  onMessage: (event: MessageEvent) => void;
  onStatusChange: (status: "connecting" | "connected" | "disconnected") => void;
  maxRetryDelay?: number; // максимальная задержка между попытками, мс
  initialRetryDelay?: number; // задержка первой попытки, мс
}

export const createReconnectingEventSource = ({
  url,
  withCredentials = true,
  onMessage,
  onStatusChange,
  maxRetryDelay = 30_000,
  initialRetryDelay = 1_000,
}: ReconnectingEventSourceOptions) => {
  let eventSource: EventSource | null = null;
  let retryTimeout: ReturnType<typeof setTimeout> | null = null;
  let retryDelay = initialRetryDelay;
  let isStopped = false; // отличаем "закрыли на unmount" от "разорвалось само"

  const connect = () => {
    if (isStopped) return;

    onStatusChange("connecting");
    eventSource = new EventSource(url, { withCredentials });

    eventSource.onopen = () => {
      retryDelay = initialRetryDelay; // сбрасываем backoff при успешном подключении
      onStatusChange("connected");
    };

    eventSource.onmessage = (event) => {
      onMessage(event);
    };

    eventSource.onerror = () => {
      onStatusChange("disconnected");
      eventSource?.close();
      eventSource = null;

      if (isStopped) return;

      // Экспоненциальный backoff с потолком — не долбим сервер
      // каждую секунду бесконечно, если он реально упал надолго
      retryTimeout = setTimeout(() => {
        retryDelay = Math.min(retryDelay * 2, maxRetryDelay);
        connect();
      }, retryDelay);
    };
  };

  connect();

  // Функция очистки — вызывается из useEffect cleanup
  return () => {
    isStopped = true;
    if (retryTimeout) clearTimeout(retryTimeout);
    eventSource?.close();
    eventSource = null;
  };
};