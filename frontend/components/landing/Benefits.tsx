import React from "react";

type FeatureItem = {
  icon: React.ElementType;
  title: string;
  description: string;
};

export function Benefits({ features }: { features: FeatureItem[] }) {
  const spanClasses = [
    "md:col-span-4",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-4",
    "md:col-span-3",
    "md:col-span-3",
  ];

  return (
    <section id="features" className="py-16 lg:py-20 border-t border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-xs font-semibold text-sky-400 tracking-wide mb-2">
            01. Возможности платформы
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Что даёт работа в реальном учебном проекте
          </h2>
          <p className="mt-3 text-base text-slate-400 leading-relaxed">
            Вместо одиночных пет-проектов — отлаженный процесс разработки, задачи
            на доске, пул-реквесты и обратная связь.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const spanClass = spanClasses[index % spanClasses.length];
            const isHighlighted = index === 0 || index === 3;

            return (
              <div
                key={index}
                className={`${spanClass} rounded-xl border border-white/[0.08] p-6 transition-colors duration-200 hover:border-sky-500/40 ${
                  isHighlighted ? "bg-[#111622]" : "bg-[#0D111A]"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-sky-400" />
                  </div>
                  <span
                    className="text-xs font-medium text-slate-500 tabular-nums"
                    style={{ fontFamily: "var(--font-landing-mono), monospace" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}