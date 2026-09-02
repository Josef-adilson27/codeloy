import React from "react";

const MentorHero = () => {
  return (
    <div>
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="flex justify-center">
          <div className="max-w-3xl flex flex-col justify-center items-center text-center">
            {/* <Badge>Для сеньоров и архитекторов</Badge> */}

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Делитесь опытом,{" "}
              <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
                находите таланты
              </span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground">
              Наблюдайте за учебными проектами, давайте архитектурные советы и
              находите перспективных джунов в свою команду. Без обязательств, в
              удобное время.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button>Стать ментором</button>
              <button>Как это работает</button>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                {/* <PlusIcon className="w-4 h-4 text-sky-500" /> */}
                <span>Бесплатное участие</span>
              </div>
              <div className="flex items-center gap-2">
                {/* <ClockIcon className="w-4 h-4 text-sky-500" /> */}
                <span>1-2 часа в неделю</span>
              </div>
              <div className="flex items-center gap-2">
                {/* <StarIcon className="w-4 h-4 text-sky-500" /> */}
                <span>Статус эксперта</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MentorHero;
