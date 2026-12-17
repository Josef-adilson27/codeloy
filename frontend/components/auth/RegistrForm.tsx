"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";
import { v4 as uuidv4 } from "uuid";

import { registerSchema, RegisterFormData } from "@/schemas/register.schema";
import { useRegister } from "@/api/auth/auth.hooks";

import { PrimaryButton } from "../ui/PrimaryButton";
import Link from "next/link";

const generateUniqueUsername = (): string => {
  const shortUuid = uuidv4().split("-")[0]; // берем только первую часть UUID
  return `user${shortUuid}`;
};

const RegistrForm = () => {
  const registerMutation = useRegister();
  const { isPending } = registerMutation;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onSubmit",
  });

  const handleRegister = async (data: RegisterFormData) => {
    registerMutation.mutate({
      email: data.email,
      password: data.password,
      role: "DEVELOPER",
      name: generateUniqueUsername(),
      consentToProcessing: data.consentToProcessing,
    });
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(handleRegister)}
        className="flex flex-col items-center w-full gap-3 "
      >
        <PrimaryInput
          label="Email"
          type="email"
          fullWidth
          disabled={isSubmitting}
          placeholder="Введите Email"
          error={errors.email?.message}
          {...register("email")}
        />

        <PrimaryInput
          label="Пароль"
          fullWidth
          disabled={isSubmitting}
          placeholder="Введите пароль"
          error={errors.password?.message}
          {...register("password")}
        />

        <PrimaryInput
          label="Повторите пароль"
          disabled={isSubmitting}
          fullWidth
          placeholder="Повторите пароль"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <div className="w-full">
          <label className="flex cursor-pointer items-start gap-2">
            <input
              type="checkbox"
              {...register("consentToProcessing")}
              disabled={isSubmitting}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-600 bg-gray-800 accent-blue-500"
            />
            <span className="text-xs leading-relaxed text-gray-400">
              Я согласен с{" "}
              <Link
                href="/privacy"
                target="_blank"
                className="text-blue-400 hover:text-blue-300 hover:underline"
              >
                политикой обработки персональных данных
              </Link>{" "}
              и даю согласие на обработку моих данных.
            </span>
          </label>
          {errors.consentToProcessing && (
            <p className="mt-1 text-xs text-red-400">
              {errors.consentToProcessing.message}
            </p>
          )}
        </div>
        <PrimaryButton type="submit" disabled={isPending} className=" my-5">
          {!isPending ? "Зарегистрироваться" : "Регистрация..."}
        </PrimaryButton>
      </form>
    </>
  );
};

export default RegistrForm;
