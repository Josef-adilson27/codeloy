'use client';

import { useBackendStatus } from "./useBackendStatus";

export function BackendStatus() {
    
  const { data: status, isLoading, error, refetch } = useBackendStatus();

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
        <span className="text-sm">Checking backend...</span>
      </div>
    );
  }

  if (!status?.isConnected) {
    return (
      <div className="flex items-center gap-2 text-destructive">
        <div className="w-2 h-2 rounded-full bg-destructive" />
        <span className="text-sm">Backend unavailable</span>
        <button
          onClick={() => refetch()}
          className="text-xs underline hover:no-underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-green-500">
      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      <span className="text-sm">Backend ready</span>
      {status.data?.uptime && (
        <span className="text-xs text-muted-foreground">
          (uptime: {Math.floor(status.data.uptime / 60)}m)
        </span>
      )}
    </div>
  );
}