"use client";

import { useState } from "react";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa6";
import { FiArrowRight } from "react-icons/fi";

type FaqItem = { question: string; answer: string };

function FAQ({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-20 border-t border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading + Conversion Box */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-sky-400 tracking-wide mb-2">
                04. Частые вопросы
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Ответы на ключевые вопросы
              </h2>
              <p className="mt-3 text-base text-slate-400 leading-relaxed">
                Всё о требованиях к уровню, длительности проектов и условиях
                участия для каждой роли.
              </p>
            </div>

            <div className="rounded-xl bg-[#111622] border border-white/[0.08] p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Готовы собрать или найти команду?
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Создайте профиль за минуту, укажите свой стек и отправьте заявку в
                открытый проект или откройте набор в свой.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Зарегистрироваться</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white border border-white/[0.1] hover:border-white/[0.25] rounded-lg transition-colors whitespace-nowrap"
                >
                  Уже есть аккаунт
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#111622] border-sky-500/40"
                      : "bg-[#0D111A] border-white/[0.08] hover:border-white/[0.18]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-5 py-4 flex justify-between items-center text-left gap-4 cursor-pointer"
                  >
                    <h3
                      className={`text-base font-semibold transition-colors ${
                        isOpen ? "text-sky-300" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </h3>
                    <FaChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-sky-400" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;