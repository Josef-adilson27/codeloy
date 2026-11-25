"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { FiCheck, FiSend } from "react-icons/fi";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Введите корректный email адрес");
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.success("Вы подписались на обновления TeamUp Dev");
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#07090E] text-slate-300">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-white"
            >
              TeamUp <span className="text-sky-400">Dev</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Платформа, где тимлиды ведут учебные IT-проекты, а разработчики
              получают реальный командный опыт и код-ревью.
            </p>
            <p className="text-xs text-slate-500">support@teamup.dev</p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-4">Платформа</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#features"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Возможности
                </Link>
              </li>
              <li>
                <Link
                  href="/#roles"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Роли
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Как работает
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Вопросы
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Account & Employers */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-4">Участие</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/register"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Регистрация
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Вход в аккаунт
                </Link>
              </li>
              <li>
                <Link
                  href="/for-employers"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Работодателям
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy_policy"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Конфиденциальность
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-semibold text-white mb-2">
              Новые проекты в почте
            </h4>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Присылаем подборки открытых команд и обновления платформы без спама.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm">
                <FiCheck className="w-4 h-4 shrink-0" />
                <span>Подписка оформлена</span>
              </div>
            ) : (
              <form
                className="flex flex-col sm:flex-row gap-2.5"
                onSubmit={handleSubscribe}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ваш email"
                  aria-label="Email для подписки"
                  className="flex-1 min-w-0 px-3.5 py-2.5 bg-[#111520] border border-white/[0.1] rounded-lg text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Подписаться</span>
                  <FiSend className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/[0.06] py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TeamUp Dev. Все права защищены.</p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy_policy"
              className="hover:text-slate-300 transition-colors"
            >
              Политика конфиденциальности
            </Link>
            <Link
              href="/register"
              className="hover:text-slate-300 transition-colors"
            >
              Создать аккаунт
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}