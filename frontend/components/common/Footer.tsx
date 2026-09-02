"use client";

import React from "react";

const Footer = () => {
  return (
    <div className="w-full flex justify-between max-lg:flex-col py-5 px-10 h-[100px] border-t-1 border-gray-800 bg-gray-950/95 backdrop-blur-md supports-backdrop-filter:bg-gray-950/60">
      <div className="flex flex-col justify-center items-center">
        <h3 className=":md:text-2xl font-bold bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent mb-3">
          DEV_TEAM_Forge
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto sm:mx-0">
          Команда. Практика. Опыт.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs text-muted-foreground text-center md:text-left">
          © 2025 TeamUp Dev. Все права защищены.
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <a
            href="#"
            className="text-xs text-muted-foreground hover:text-sky-400 transition"
          >
            О проекте
          </a>
          <a
            href="#"
            className="text-xs text-muted-foreground hover:text-sky-400 transition"
          >
            Политика конфиденциальности
          </a>
          <a
            href="#"
            className="text-xs text-muted-foreground hover:text-sky-400 transition"
          >
            Пользовательское соглашение
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
