// app/reset-password/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { FiLoader } from "react-icons/fi";
import { useResetPassword, useValidateResetToken } from "@/api/auth/auth.hooks";

// ============================================
// СХЕМА ВАЛИДАЦИИ
// ============================================
const resetSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Пароль должен быть минимум 8 символов")
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
        message:
          "Пароль должен содержать заглавную букву, строчную букву и цифру",
      }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

type ResetFormData = z.infer<typeof resetSchema>;

// ============================================
// КОМПОНЕНТ
// ============================================


export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  // ============================================
  // ХУКИ
  // ============================================
  const resetPassword = useResetPassword();
  const {
    data: tokenData,
    isLoading: isTokenLoading,
    error: tokenError,
  } = useValidateResetToken(token);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
  });

  // ============================================
  // ОТПРАВКА ФОРМЫ
  // ============================================
  const onSubmit = async (data: ResetFormData) => {
    if (!token) {
      toast.error('Токен не найден');
      return;
    }

    try {
      await resetPassword.mutateAsync({
        token,
        newPassword: data.newPassword,
      });

      toast.success('Пароль успешно изменен!');
      setTimeout(() => router.push('/login'), 2000);
    } catch (error: any) {
      // Ошибка уже обработана в хуке useResetPassword
      // Но можно добавить дополнительную логику
      console.error('Reset password error:', error);
    }
  };

  // ============================================
  // СОСТОЯНИЯ ЗАГРУЗКИ ТОКЕНА
  // ============================================
  if (isTokenLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <FiLoader className="w-8 h-8 text-blue-400 animate-spin" />
      </div>
    );
  }

  // ============================================
  // ОШИБКА ПРОВЕРКИ ТОКЕНА
  // ============================================
  if (tokenError || !tokenData?.valid) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-gray-900/80 border border-gray-700/50 rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-white">
            Недействительная ссылка
          </h2>
          <p className="text-gray-400 mt-2">
            Ссылка для сброса пароля недействительна или истекла.
          </p>
          <button
            onClick={() => router.push('/forgot-password')}
            className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Запросить новую ссылку
          </button>
        </div>
      </div>
    );
  }

  // ============================================
  // УСПЕХ (ПАРОЛЬ ИЗМЕНЕН)
  // ============================================
  if (resetPassword.isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-gray-900/80 border border-gray-700/50 rounded-2xl p-8 text-center">
          <div className="text-green-400 text-4xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-white">Пароль изменен!</h2>
          <p className="text-gray-400 mt-2">
            Вы будете перенаправлены на страницу входа...
          </p>
        </div>
      </div>
    );
  }

  // ============================================
  // ОШИБКА СБРОСА ПАРОЛЯ
  // ============================================
  if (resetPassword.isError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-gray-900/80 border border-gray-700/50 rounded-2xl p-8 text-center">
          <div className="text-red-400 text-4xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-white">Ошибка</h2>
          <p className="text-gray-400 mt-2">
            {resetPassword.error?.message || 'Не удалось сбросить пароль'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  // ============================================
  // ФОРМА
  // ============================================
  return (
    <div className="min-h-screen w-100 flex items-center justify-center ">
      
      <div className=" w-full card-primary  p-8">
        <h1 className="text-2xl font-light text-white text-center mb-6">
          Сброс пароля
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Новый пароль */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Новый пароль
            </label>
            <PrimaryInput
              type="password"
              {...register('newPassword')}
              placeholder="Введите новый пароль"
              disabled={resetPassword.isPending}
              className={`w-full px-4 py-2 bg-gray-800/50 border ${
                errors.newPassword ? 'border-red-500' : 'border-gray-700'
              } rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition`}
            />
            {errors.newPassword && (
              <p className="text-red-400 text-sm mt-1">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          {/* Подтверждение пароля */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Подтвердите пароль
            </label>
            <PrimaryInput
              type="password"
              {...register('confirmPassword')}
              placeholder="Подтвердите пароль"
              disabled={resetPassword.isPending}
              className={`w-full px-4 py-2 bg-gray-800/50 border ${
                errors.confirmPassword ? 'border-red-500' : 'border-gray-700'
              } rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition`}
            />
            {errors.confirmPassword && (
              <p className="text-red-400 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Кнопка */}
          <PrimaryButton
            type="submit"
            fullWidth
            disabled={resetPassword.isPending}
          >
            {resetPassword.isPending ? (
              <>
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Сохранение...
              </>
            ) : (
              'Сменить пароль'
            )}
          </PrimaryButton>
        </form>
      </div>
    </div>
  );
}
