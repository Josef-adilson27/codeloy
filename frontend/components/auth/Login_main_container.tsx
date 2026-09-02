import Link from "next/link";
import Description from "./Description";
import LoginForm from "./LoginForm";

export const LoginMainContainer = () => {
  return (
    <div className="flex w-full justify-around items-center p-5 max-sm:px-3">
      <Description />
      <div className="flex flex-col pb-5   w-[500px] max-sm:w-full h-max  min-[500px]:bg-gray-500/10 border-1 border-gray-800 rounded-xl">
        <div className="text-center pt-8 space-y-4">
          <h1 className="text-3xl font-bold">IT_Forge</h1>
          <p className="text-md text-muted-foreground mt-1">Вход</p>
        </div>
        <div className="px-10 py-5 max-sm:px-3">
          <LoginForm />
        </div>
        <div className=" flex justify-center gap-3 p-2">
          <span>Нет аккаунта?</span>
          <Link href="/register">
            {" "}
            <span className="text-blue-500">Зарегистрироваться</span>
          </Link>
        </div>
        <div className="w-full text-center py-3">
           <Link href="/forgot_password">
          <small className="text-blue-500"> Забыли пароль?</small>
           </Link>
        </div>
      </div>
    </div>
  );
};
