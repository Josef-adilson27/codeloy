// app/forgot-password/page.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import Link from "next/link";
import { FiArrowLeft, FiCheckCircle, FiMail } from "react-icons/fi";
import { useForgotPassword } from "@/api/auth/auth.hooks";

const forgotSchema = z.object({
  email: z.string().email("Введите корректный email"),
});

type ForgotFormData = z.infer<typeof forgotSchema>;

export default function ForgotPasswordMainContainer() {
  const [email, setEmail] = useState("");
  const forgotPassword = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async (data: ForgotFormData) => {

    setEmail(data.email);
    forgotPassword.mutateAsync(data);
  };

  if (forgotPassword.isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full  border border-gray-700/50 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheckCircle className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white">Письмо отправлено</h2>
          <p className="text-gray-400 mt-2">
            Мы отправили инструкции по сбросу пароля на <strong>{email}</strong>
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Проверьте папку «Спам», если письмо не пришло через несколько минут
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Вернуться к входу
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-900/80 border border-gray-700/50 rounded-2xl p-8">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
        >
          <FiArrowLeft className="w-4 h-4" />
          Назад
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <FiMail className="w-6 h-6 text-blue-400" />
          <h1 className="text-2xl font-bold text-white">Сброс пароля</h1>
        </div>

        <p className="text-gray-400 text-sm mb-6">
          Введите email, указанный при регистрации, и мы отправим ссылку для
          сброса пароля.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Email
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="ivan@example.com"
              disabled={forgotPassword.isPending}
              className={`w-full px-4 py-3 bg-gray-800/50 border ${
                errors.email ? "border-red-500" : "border-gray-700"
              } rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition`}
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={forgotPassword.isPending}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {forgotPassword.isPending ? (
              <>
                <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                Отправка...
              </>
            ) : (
              "Отправить ссылку"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Вспомнили пароль?{" "}
          <Link
            href="/login"
            className="text-blue-400 hover:text-blue-300 transition"
          >
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}
