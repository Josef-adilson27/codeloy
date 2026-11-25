import React from "react";

type StepItem = {
  icon: React.ElementType;
  title: string;
  description: string;
  step: string;
};

function HowItWorks({ steps }: { steps: StepItem[] }) {
  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-20 border-t border-white/[0.06]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-xs font-semibold text-sky-400 tracking-wide mb-2">
            03. Процесс работы
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            От идеи проекта до готового кейса в резюме
          </h2>
          <p className="mt-3 text-base text-slate-400 leading-relaxed">
            Четыре понятных этапа, через которые проходит каждая команда на
            платформе.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="flex flex-col justify-between rounded-xl bg-[#0D111A] border border-white/[0.08] hover:border-sky-500/35 p-6 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-sky-400" />
                    </div>
                    <span
                      className="text-sm font-semibold text-sky-400 tabular-nums"
                      style={{ fontFamily: "var(--font-landing-mono), monospace" }}
                    >
                      {step.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
