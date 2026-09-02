"use client";
import { Users, FolderGit2, Star, Code2 } from "lucide-react";


const stats = [
  {
    icon: Users,
    value: "50+",
    label: "Разработчиков",
  },
  {
    icon: FolderGit2,
    value: "10+",
    label: "Активных проектов",
  },
  {
    icon: Star,
    value: "5",
    label: "Менторов-экспертов",
  },
  {
    icon: Code2,
    value: "100+",
    label: "Выполненных задач",
  },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden">
      {/* Фоновый градиент */}
      <div className="absolute inset-0" />

      <div className="container mx-auto relative ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-langing-border  rounded-xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
            >
               {/* Эффект свечения при ховере */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-sky-500/5 via-transparent to-sky-500/5" />
              {/* Иконка с обводкой */}
              <div className="flex justify-center mb-4 ">
                <div
                  className={`p-3 rounded-xl bg-icon-landing-blue border border border-langing-border group-hover:border-primary/30 transition-colors`}
                >
                  <stat.icon
                    className={`w-6 h-6 text-landing-blue transition-transform `}
                  />
                </div>
              </div>

              {/* Значение с градиентом */}
              <div className={`text-3xl md:text-4xl font-bold  text-landing-blue`}>
                {stat.value}
              </div>

              {/* Подпись */}
              <div className="text-sm text-foreground-muted transition-colors">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
