"use client";

import { FiSend } from "react-icons/fi";


export function Footer() {
  return (
    <footer className="border-t border-border bg-background/95 border-gray-800 bg-gray-950/95 backdrop-blur-md supports-backdrop-filter:bg-gray-950/60">
      {/* Основная часть футера */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-8">
          {/* Колонка 1: Лого и описание */}
          <div className="col-span-1 sm:col-span-2 md:col-span-1 text-center sm:text-left">
            <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent mb-3">
              TeamUp Dev
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto sm:mx-0">
              Платформа, где тимлиды создают учебные проекты, а разработчики
              получают реальный командный опыт.
            </p>
          </div>

          {/* Колонка 2: Навигация */}
          <div className="col-span-1 text-center sm:text-left">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Навигация
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#features"
                  className="text-sm text-muted-foreground hover:text-sky-400 transition block sm:inline-block"
                >
                  Возможности
                </a>
              </li>
              <li>
                <a
                  href="#roles"
                  className="text-sm text-muted-foreground hover:text-sky-400 transition block sm:inline-block"
                >
                  Роли
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-sm text-muted-foreground hover:text-sky-400 transition block sm:inline-block"
                >
                  Как работает
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-sm text-muted-foreground hover:text-sky-400 transition block sm:inline-block"
                >
                  Вопросы
                </a>
              </li>
            </ul>
          </div>

          {/* Колонка 3: Соцсети и контакты */}
          <div className="col-span-1 text-center sm:text-left">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Контакты
            </h4>
            <div className="flex gap-4 justify-center sm:justify-start mb-4">
              {/* Telegram */}
              <a
                href="#"
                className="group relative w-10 h-10 rounded-full bg-sky-500/10 flex items-center justify-center border border-sky-500/20 hover:bg-sky-500/20 hover:border-sky-500/40 transition-all duration-300 hover:-translate-y-0.5"
                aria-label="Telegram"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 25 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.78 18.65l.28-4.23l7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3L3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"
                    fill="currentColor"
                  />
                </svg>
              </a>

              {/* Email */}
              <a
                href="mailto:info@teamup.dev"
                className="group relative w-10 h-10 rounded-full bg-sky-500/10 flex items-center justify-center border border-sky-500/20 hover:bg-sky-500/20 hover:border-sky-500/40 transition-all duration-300 hover:-translate-y-0.5"
                aria-label="Email"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 22 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 5h13a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3m0 1c-.5 0-.94.17-1.28.47l7.78 5.03l7.78-5.03C18.94 6.17 18.5 6 18 6H5m6.5 6.71L3.13 7.28C3.05 7.5 3 7.75 3 8v9a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V8c0-.25-.05-.5-.13-.72l-8.37 5.43Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="break-all">support@teamup.dev</p>
              <p className="mt-1">© 2025 TeamUp Dev</p>
            </div>
          </div>

          {/* Колонка 4: Форма подписки */}
          <div className="col-span-1 sm:col-span-2 md:col-span-1 text-center sm:text-left">
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Будь в курсе
            </h4>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto sm:mx-0">
              Подпишись на новости о новых проектах и возможностях
            </p>

            <form
              className="flex flex-col gap-3 max-w-md mx-auto sm:mx-0"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative">
                <input
                  type="email"
                  placeholder="Ваш email"
                  className="w-full px-4 py-2.5 bg-background border border-sky-500/20 rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/30 transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                className="group relative px-4 py-2.5 bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg text-white text-sm font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 active:scale-95 md:active:scale-100"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Подписаться 
                  <FiSend className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-sky-600 to-sky-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </form>

            <p className="text-xs text-muted-foreground mt-3">
              Никакого спама. Только полезные новости.
            </p>
          </div>
          
        </div>
      </div>

      {/* Нижняя часть футера (копирайт и ссылки) */}
      <div className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4">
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
      </div>

    </footer>
  );
}