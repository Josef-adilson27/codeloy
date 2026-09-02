"use client";

import { createContext, useContext, ReactNode, useEffect } from "react";
import { ErrorDisplay } from "@/components/common/ErrorDisplay";
import { Loader } from "@/components/common/Loader";
import { useCurrentUser, useRefreshToken } from "@/api/auth/auth.hooks";


import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { User } from "@/api/auth/types";

type CurrentUserContextType = {
  user: User;
  isLoading: boolean;
  error: Error | null;
  refetchUser: () => void;
};

const UserContext = createContext<CurrentUserContextType | undefined>(
  undefined,
);

export const CurrentUserProvider = ({ children }: { children: ReactNode }) => {
  const { data, isLoading, error, refetch } = useCurrentUser();

  const refreshToken = useRefreshToken();

  const updateToken = () => {
    refreshToken.mutateAsync();
  };

  if (error?.message?.includes("Не авторизован")) {
    return (
      <div className=" flex justify-center items-center w-full">
        <div className="card-primary flex flex-col items-center gap-10 py-8 px-10">
          <p>Ваша сессия истекла. Пожалуйста обновитесь...</p>
          <PrimaryButton onClick={updateToken}>Обновить</PrimaryButton>
        </div>
      </div>
    );
  }

  // ============================================
  // Показываем загрузку
  // ============================================

  if (isLoading || refreshToken.isPending) {
    return <Loader />;
  }

  // ============================================
  // Ошибка (если рефреш не удался)
  // ============================================
  if (error && !refreshToken.isSuccess) {
    return <ErrorDisplay onRetry={refetch} />;
  }

  // ============================================
  // Нет данных
  // ============================================
  if (!data?.user) {
    return <Loader />;
  }

  // ============================================
  // Успех
  // ============================================
  return (
    <UserContext.Provider
      value={{
        user: data.user,
        isLoading: false,
        error: null,
        refetchUser: refetch,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
export const useCurrentProfileUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
};
