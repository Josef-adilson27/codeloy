"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { PrimaryInput } from "../ui/PrimaryInput";
import { v4 as uuidv4 } from "uuid";

import { registerSchema, RegistrFormData } from "@/schemas/register.schema";
import { useRegister } from "@/api/auth/auth.hooks";


import { PrimaryButton } from "../ui/PrimaryButton";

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
  } = useForm<RegistrFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onSubmit",
  });

  const handleRegister = async (data: RegistrFormData) => {
    registerMutation.mutate({
      email: data.email,
      password: data.password,
      role: "DEVELOPER",
      name: generateUniqueUsername(),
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
          disabled={isSubmitting}
          placeholder="Введите Email"
          error={errors.email?.message}
          {...register("email")}
        />

        <PrimaryInput
          label="Пароль"
       
          disabled={isSubmitting}
          placeholder="Введите пароль"
          error={errors.password?.message}
          {...register("password")}
        />
        
        <PrimaryInput
          label="Повторите пароль"

          disabled={isSubmitting}
          placeholder="Повторите пароль"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <PrimaryButton
          type="submit"
          disabled={isPending}
          className=" my-5"
        >
          {!isPending ? "Зарегистрироваться" : "Регистрация..."}
        </PrimaryButton>
      </form>
    </>
  );
};

export default RegistrForm;
