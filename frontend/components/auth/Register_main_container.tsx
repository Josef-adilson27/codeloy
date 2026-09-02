"use client";
import { PrimaryButton } from "../ui/PrimaryButton";
import Description from "./Description";
import RegistrForm from "./RegistrForm";

import Link from "next/link";

export const RegisterMainContainer = () => {
  return (
    <div className="flex w-full justify-around items-center p-5 max-sm:px-3">
      <Description />
      <div className=" flex flex-col gap-8 items-center">
        <div className="flex flex-col pb-8   w-[500px] max-sm:w-full h-max  min-[500px]:bg-gray-500/10 border-1 border-gray-800 rounded-xl">
          <div className="text-center pt-8 space-y-4">
            <h1 className="text-3xl font-bold">IT_Forge</h1>
            <p className="text-md text-muted-foreground mt-1">Регистрация</p>
          </div>
          <div className="px-10 py-5 max-sm:px-3">
            <RegistrForm />
          </div>
          <div className=" flex justify-center gap-3 ">
            <span>Уже есть аккаунт?</span>
            <Link href="/login">
              {" "}
              <span className="text-blue-500">Войти</span>
            </Link>
          </div>
          <div className="w-full text-center py-3">
            <Link href="/forgot_password">
              <small className="text-blue-500"> Забыли пароль?</small>
            </Link>
          </div>
        </div>

        <PrimaryButton fullWidth>Зарегистриватся как компания</PrimaryButton>
      </div>
    </div>
  );
};
