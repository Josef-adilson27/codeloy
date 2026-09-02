import { useRef } from "react";
import type { UseMutationResult } from "@tanstack/react-query";


export function useGuardedSubmit<TVariables, TData = unknown>(
  mutation: Pick<UseMutationResult<TData, unknown, TVariables>, "mutateAsync">,
) {
  const isSubmittingRef = useRef(false);

  return async (variables: TVariables) => {
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    try {
      await mutation.mutateAsync(variables);
    } finally {
      isSubmittingRef.current = false;
    }
  };
}