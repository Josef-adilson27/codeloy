// app/choose-role/page.tsx
"use client";
import { useState } from "react";

import { useCurrentUserData } from "@/api/auth/auth.hooks";
import { useUpdateUserProfile } from "@/api/user/user.hooks";

import { useRouter } from "next/navigation";
import { FiCheck, FiCode, FiLoader, FiUsers } from "react-icons/fi";
import { FaArrowRight, FaGraduationCap } from "react-icons/fa6";
import { Loader } from "@/components/common/Loader";
import { UserRole } from "@/api/auth/types";

export default function ChooseRolePage() {
  const router = useRouter();
  const updateUserProfile = useUpdateUserProfile();
  const { data: user, isLoading: isUserLoading } = useCurrentUserData(); 

  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  type T = {
    id: "DEVELOPER" | "TEAMLEAD" | "MENTOR";
    label: string;
    icon: React.ElementType;
    description: string;
    color: string;
  };

  const roles: T[] = [
    {
      id: "DEVELOPER",
      label: "Разработчик",
      icon: FiCode,
      description: "Участвую в проектах, выполняю задачи, прокачиваю навыки",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "TEAMLEAD",
      label: "Тимлид",
      icon: FiUsers,
      description: "Управляю проектами, веду команду, распределяю задачи",
      color: "from-purple-500 to-violet-500",
    },
    {
      id: "MENTOR",
      label: "Ментор",
      icon: FaGraduationCap,
      description: "Делюсь опытом, помогаю развиваться, даю советы",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const handleRoleSelect = (roleId: UserRole) => {
    setSelectedRole(roleId);
  };

  const handleSubmit = async () => {
    if (!selectedRole) return;
    setIsSubmitting(true);
    try {
      await updateUserProfile.mutateAsync({ role: selectedRole });
      router.push("/profile");
    } catch (error) {
      console.error("Ошибка выбора роли:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 ">
      <div className="w-full max-w-3xl">
        {/* Заголовок */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold ">
            IT_Forge
          </h1>
          <p className="text-muted-foreground mt-2 text-2xl py-3">
            Выберите вашу роль на платформе
          </p>
          <p className="text-sm text-muted-foreground/70">
            Вы сможете изменить роль позже в настройках
          </p>
        </div>

        {/* Карточки ролей */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {roles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;

            return (
              <button
                key={role.id}
                type="button"
                onClick={() => handleRoleSelect(role.id)}
                className={`
                  relative group p-6 rounded-2xl  transition-all duration-300 text-left
               
                 bg-white/5
                  hover:bg-white/10
                
                `}
                disabled={isSubmitting}
              >
                {/* Индикатор выбора */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-blue-400 flex items-center justify-center">
                    <FiCheck className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* Иконка */}
                <div
                  className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300
                  ${
                    isSelected
                      ? `bg-gradient-to-r ${role.color}`
                      : `bg-${role.id === "DEVELOPER" ? "blue" : role.id === "TEAMLEAD" ? "purple" : "emerald"}-500/10 group-hover:bg-${role.id === "DEVELOPER" ? "blue" : role.id === "TEAMLEAD" ? "purple" : "emerald"}-500/20`
                  }
                `}
                >
                  <Icon
                    className={`
                    w-6 h-6 transition-all duration-300
                    ${isSelected ? "text-white" : `text-${role.id === "DEVELOPER" ? "blue" : role.id === "TEAMLEAD" ? "purple" : "emerald"}-400`}
                  `}
                  />
                </div>

                {/* Текст */}
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {role.label}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {role.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Кнопка продолжения */}
        <button
          onClick={handleSubmit}
          disabled={!selectedRole || isSubmitting}
          className={`
            w-full py-4 rounded-xl font-medium text-white transition-all duration-300
            flex items-center justify-center gap-2
            ${
              selectedRole && !isSubmitting
                ? "bg-white/5 hover:bg-white/10"
                : "bg-white/10 cursor-not-allowed opacity-50"
            }
          `}
        >
          {isSubmitting ? (
            <>
              <FiLoader className="w-5 h-5 animate-spin" />
              Сохранение...
            </>
          ) : (
            <>
              Продолжить
              <FaArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

        {/* Дополнительная информация */}
        <p className="text-xs text-center text-muted-foreground/50 mt-4">
          Вы сможете изменить роль в любой момент в настройках профиля
        </p>
      </div>
    </div>
  );
}
