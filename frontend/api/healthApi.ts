type ConnectionStatus = {
  isConnected: boolean;
  message: string;
  statusCode?: number;
  error?: string;
  data?: {           // 👈 опциональное поле
    uptime?: number;
    environment?: string;
    [key: string]: unknown; // для других полей
  };
};

const BACKEND_URL = "http://localhost:4000"


class HealthApi {
  async check(): Promise<ConnectionStatus> {
    try {
      const response = await fetch(`${BACKEND_URL}/api/health`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        // Таймаут 5 секунд
        signal: AbortSignal.timeout(5000),
      });

      if (response.ok) {
        const data = await response.json();
        return {
          isConnected: true,
          message: data.message || "Connected to backend",
          statusCode: response.status,
          data: {
            uptime: data.uptime,
            environment: data.environment,
          },
        };
      }

      return {
        isConnected: false,
        message: "Backend returned error",
        statusCode: response.status,
      };
    } catch (error: unknown) {
      if (error instanceof Error && error.name === "TimeoutError") {
        return {
          isConnected: false,
          message: "Connection timeout",
          error: "Backend did not respond within 5 seconds",
        };
      }

      return {
        isConnected: false,
        message: "Cannot connect to backend",
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  async detailedCheck(): Promise<ConnectionStatus & { details?: any }> {
    try {
      const response = await fetch(`${BACKEND_URL}/health/detailed`, {
        method: "GET",
        signal: AbortSignal.timeout(10000),
      });

      if (response.ok) {
        const data = await response.json();
        return {
          isConnected: true,
          message: "Backend is healthy",
          statusCode: response.status,
          data: {
            uptime: data.uptime,
            checks: data.checks,
          },
        };
      }

      return {
        isConnected: false,
        message: "Backend is degraded",
        statusCode: response.status,
      };
    } catch (error: unknown) {
      return {
        isConnected: false,
        message: "Cannot connect to backend",
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

}

export const healthApi = new HealthApi();