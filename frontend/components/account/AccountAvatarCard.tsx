"use client";

import { useUploadUserAvatar } from "@/api/photosApi/photos.hooks";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import { getRoleColor, getRoleText } from "@/helpers/helpers";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FiCamera } from "react-icons/fi";
import AccountActionsButtons from "./AccountActionsButtons";


export const AccountAvatarCard = () => {

  const { user } = useAppUserData();

  const uploadAvatar = useUploadUserAvatar();
  const isUploading = uploadAvatar.isPending;
  const [localAvatar, setLocalAvatar] = useState(user.avatar);

  useEffect(() => {
    setLocalAvatar(user.avatar);
  }, [user]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Пожалуйста, выберите изображение");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Файл не должен превышать 5MB");
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setLocalAvatar(previewUrl);

    await uploadAvatar.mutateAsync(file);

    e.target.value = "";
  };

  const getAvatarUrl = () => {
    if (!localAvatar || typeof localAvatar !== "string") {
      return "https://api.dicebear.com/9.x/pixel-art/svg?seed=default";
    }
    if (localAvatar.trim() === "") {
      return "https://api.dicebear.com/9.x/pixel-art/svg?seed=default";
    }
    return localAvatar;
  };

  return (
    <div
      className="
      p-4 sm:p-6 text-center
    card-primary
    "
    >
      <div className="relative inline-block">
        <div className="w-32 h-32 md:w-32 md:h-32 rounded-full bg-gradient-to-br  from-blue-500 to-purple-600 flex items-center justify-center mx-auto overflow-hidden">
          <Image
            width={128}
            height={128}
            src={getAvatarUrl()}
            alt={"avatar"}
            className="w-full h-full object-top-left"
            unoptimized
          />
        </div>

        <button
          title="Изменить аватар"
          onClick={() => document.getElementById("avatar-input")?.click()}
          disabled={isUploading}
          className="absolute bottom-0 right-0 p-1.5 md:p-2 bg-blue-600 rounded-full hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FiCamera className="w-5 h-5 md:w-4 md:h-4 text-white" />
        </button>

        <input
          title="загрузка аватара"
          id="avatar-input"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-white mt-4">
        {user.name || "Без имени"}
      </h2>

      <div className="max-sm:hidden flex items-center justify-center gap-2 mt-2">
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getRoleColor(user.role)}`}
        >
          {getRoleText(user.role)}
        </span>
      </div>

      <div className=" flex justify-center  border-t border-gray-800  mt-5 pt-5">
        <div className="flex flex-wrap gap-10 ">
          <div className="text-center">
            <p className="text-white font-semibold">{user.rating || 0}</p>
            <p className="text-gray-500 text-xs mt-1">Рейтинг</p>
          </div>

          <div className="text-center">
            <p className="text-white font-semibold">
              {user.completedProjectsCount || 0}
            </p>
            <p className="text-gray-500 text-xs mt-1">Проектов</p>
          </div>
          <div className="text-center">
            <p className="text-white font-semibold">{55}</p>
            <p className="text-gray-500 text-xs mt-1">Задач</p>
          </div>
          <div className="text-center">
            <p className="text-white font-semibold">{75}</p>
            <p className="text-gray-500 text-xs mt-1">PR</p>
          </div>
        </div>
      </div>
      <div className="flex justify-start pt-3">

          <AccountActionsButtons />
      </div>
    </div>
  );
};
