import React from 'react';
import { Award, Users, Brain, FolderOpen } from "lucide-react";

const benefits = [
  { 
    title: "Признание в сообществе", 
    desc: "Значок Эксперт, публичный рейтинг, упоминание в соцсетях платформы.",
    icon: Award
  },
  { 
    title: "Поток кандидатов", 
    desc: "Первыми узнаете о лучших джунах и можете пригласить их к себе.",
    icon: Users
  },
  { 
    title: "Развитие навыков", 
    desc: "Объяснение сложных вещей — лучший способ структурировать свои знания.",
    icon: Brain
  },
  { 
    title: "Портфолио ментора", 
    desc: "Сертификаты и подтвержденные проекты, где вы были ментором.",
    icon: FolderOpen
  },
];

const MentoWhatGets = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Что ты{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              получаешь
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Конкретные результаты от менторства
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {benefits.map((benefit, i) => (
            <div 
              key={i} 
              className="group flex gap-4 p-4 rounded-xl bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-sky-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
            >
              {/* Иконка */}
              <div className="relative">
                {/* Пульсирующий фон (только на десктопе при ховере) */}
                <div className="absolute inset-0 rounded-lg bg-sky-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-110 blur-sm" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-sky-500/20 to-sky-500/5 rounded-lg flex items-center justify-center flex-shrink-0 border border-sky-500/30 group-hover:scale-110 transition-all duration-300 group-hover:border-sky-500/60">
                  <benefit.icon className="w-5 h-5 text-sky-500" strokeWidth={1.5} />
                </div>
              </div>

              {/* Текст */}
              <div className="flex-1">
                <h3 className="font-semibold text-foreground group-hover:text-sky-400 transition-colors text-base md:text-lg">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MentoWhatGets;
