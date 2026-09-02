// components/LogoutButton.tsx

import { useLogoutUser } from "@/api/auth/auth.hooks";
import { FiLoader, FiLogOut } from "react-icons/fi";

export function LogoutButton() {
  const logout = useLogoutUser();
  const { isPending } = logout;

  const handleLogout = async () => {
    if (confirm("Вы хотите выйти и завершить сессию?")) {
      await logout.mutateAsync();
    }
  };

  return (
    <div className=" flex justify-start w-full  py-2  ">
      <button
        onClick={handleLogout}
        disabled={isPending}
        className="w-full flex items-center gap-3  py-3 rounded-xl text-red-400 hover:text-red-300  transition-all duration-200 "
      >
        {isPending ? (
          <FiLoader className="w-5 h-5 animate-spin" />
        ) : (
          <FiLogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        )}
        <span className="font-medium">{isPending ? "Выход..." : "Выйти"}</span>
      </button>
    </div>
  );
}
