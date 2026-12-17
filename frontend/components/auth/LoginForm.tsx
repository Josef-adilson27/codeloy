import { LoginFormData, loginSchema } from "@/schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";
import { useLoginUser } from "@/api/auth/auth.hooks";

const LoginForm = () => {
  const registerMutation = useLoginUser();
  const { isPending } = registerMutation;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    // defaultValues: { email: "", password: "" },
  });

  const handleLogin = async (data: LoginFormData) => {
    registerMutation.mutateAsync(data);
  };

  return (
    <form
      onSubmit={handleSubmit(handleLogin)}
      className="flex flex-col items-center w-full gap-8"
    >
      <PrimaryInput
        label="Email"
        type="email"
        disabled={isSubmitting}
        fullWidth
        placeholder="Введите Email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PrimaryInput
        label="Пароль"
        type="password"
        fullWidth
        disabled={isSubmitting}
        placeholder="Введите пароль"
        error={errors.password?.message}
        {...register("password")}
      />
      <button
        type="submit"
        disabled={isPending}
        className="bg-sky-600 hover:bg-sky-500 text-white font-medium px-20 py-2.5 rounded-lg 
        transition-all duration-300 shadow-lg shadow-sky-500/20
        disabled:opacity-50 disabled:cursor-not-allowed
        hover:scale-105 active:scale-95"
      >
        {!isPending ? "Войти" : "Вход..."}
      </button>
    </form>
  );
};

export default LoginForm;
