// hooks/useRegister.ts
import {
  CurrentUserDataResponce,
  RegisterData,
  RegisterResponse,
} from "@/api/auth/types";

import { useMutation, useQuery } from "@tanstack/react-query";

import { useRouter } from "next/navigation";
import { UsersAuth } from "./userAuth";
import { toast } from "sonner";
import { authKeys } from "../react-query-keys";


const auth = new UsersAuth();

export function useRegister() {
  const router = useRouter();

  return useMutation<RegisterResponse, Error, RegisterData>({
    mutationFn: (data: RegisterData) => auth.register(data),
    onSuccess: () => {
      router.push("/role_select");
    },
  });
}

export function useCurrentUserData() {
  return useQuery<CurrentUserDataResponce>({
    queryKey: authKeys.currentUser(),
    queryFn: async (): Promise<CurrentUserDataResponce> => {
      const response = await auth.getMe();
      return response as CurrentUserDataResponce;
    },
    staleTime: 1000 * 60 * 5, // 5 минут
    gcTime: 1000 * 60 * 10, // 10 минут
    refetchOnWindowFocus: false,
  });
}

export function useLogoutUser() {
  const router = useRouter();
  return useMutation({
    mutationFn: () => auth.logout(),
    onSuccess: () => {
      console.log("Успешный выход");

      router.push("/");
    },
    onError: (error: Error) => {
      console.error("Ошибка регистрации:", error.message);
    },
  });
}

export function useLoginUser() {
  const router = useRouter();
  return useMutation({
    mutationFn: auth.login,
    onSuccess: () => {
      console.log("Успешный выход");
      router.push("/profile");
    },
    onError: (error: Error) => {
      toast.error(error.message);
      console.error("Ошибка регистрации:", error.message);
    },
  });
}

export function useRefreshToken() {
  return useMutation({
    mutationFn: auth.refreshToken,
    onSuccess: () => {
      console.log("Успешный Refresh  ");
      toast.success("Успешный выход Refresh!");
    },
    onError: (error: Error) => {
      console.error("Ошибка регистрации:", error.message);
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: auth.forgotPassword,
    onSuccess: () => {},
    onError: (error: Error) => {
      console.error("Ошибка сброса пароля:", error.message);
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: auth.resetPassword,
    onError: (error: Error) => {
      console.error("Ошибка сброса пароля:", error.message);
    },
  });
}

export function useValidateResetToken(token: string | null) {
  return useQuery({
    queryKey: authKeys.validateResetToken(token),
    queryFn: () => auth.resetTokenValidate(token!),
    enabled: !!token && token.length > 0,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}