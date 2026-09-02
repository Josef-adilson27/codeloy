"use client";
export function Hero() {
  return (
    <section className="relative overflow-hidden text-foreground pt-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-600/5 via-transparent to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto text-center relative z-10 px-4">
        {/* Status Badge */}
        <div className="inline-flex items-center rounded-full bg-sky-600/20 px-4 py-1.5 mb-6 border border-sky-500/20">
          <span className="text-sky-200 text-sm font-medium [text-shadow:0_0_15px_rgba(56,189,248,0.7)]">
            ✨ Открыт набор первых участников
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-tight">
          Получи реальный{" "}
          <span className="bg-gradient-to-r from-sky-400 to-blue-400 bg-clip-text text-transparent [text-shadow:0_0_30px_rgba(56,189,248,0.3)]">
            командный опыт
          </span>{" "}
          в IT
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg max-w-2xl mx-auto text-sky-200/80 animate-pulse [text-shadow:0_0_15px_rgba(56,189,248,0.7)] leading-relaxed">
          Платформа, где тимлиды создают учебные проекты, а разработчики
          присоединяются к ним для совместной работы над реальным кодом.
        </p>


        {/* About Text - улучшенный */}
        <div className="mt-12 max-w-4xl mx-auto ">
          <div className="space-y-4 text-sky-200/80 leading-relaxed text-sm md:text-base">
            <p>
              Добро пожаловать на платформу, где каждый разработчик растёт сам и
              помогает расти другим. Мы создали пространство, где вы можете создавать
              проекты и вести команды — для профессионального и личностного развития.
            </p>
            <p>
              Хотите попробовать себя в роли тимлида? Развить лидерские и
              организаторские навыки? Вы попали по адресу. Ваш вклад, даже если вы
              только начинаете, будет ценен для тех, кто тоже стремится к развитию.
            </p>
            <p>
              А если ваша цель — набраться опыта и собрать сильное портфолио — просто
              выберите проект по своему стеку и отправьте заявку тимлиду. Или создайте
              свой собственный проект — пусть он будет тем, что вам действительно
              нравится, за это скажут спасибо.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 py-2">
              <div className="bg-sky-500/5 border border-sky-500/10 rounded-xl p-3 text-center">
                <span className="text-sky-300 font-medium">📚 Учебные проекты</span>
                <p className="text-sky-400/60 text-xs mt-0.5">Никакой коммерческой тайны</p>
              </div>
              <div className="bg-sky-500/5 border border-sky-500/10 rounded-xl p-3 text-center">
                <span className="text-sky-300 font-medium">🧭 Менторство</span>
                <p className="text-sky-400/60 text-xs mt-0.5">Советы и направление</p>
              </div>
              <div className="bg-sky-500/5 border border-sky-500/10 rounded-xl p-3 text-center">
                <span className="text-sky-300 font-medium">⭐ Рейтинг</span>
                <p className="text-sky-400/60 text-xs mt-0.5">Лучшие на вершине</p>
              </div>
            </div>
            <p>
              Тимлид может пригласить ментора, который поможет с качеством кода и архитектурой, но ментор не пишет код за вас — он направляет, советует и помогает найти правильный путь.
            </p>
            <p>
              На платформе есть рейтинг разработчиков — лучшие поднимаются на вершину. Готовы быть среди них? На платформу заходят работодатели и HR в поиске сильных разработчиков, дальше вы сами знаете, что это значит.
            </p>
            <div className="pt-4 border-t border-sky-500/10 text-center">
              <p className="text-sky-100 font-semibold text-base">
                Программистов миллионы, но не каждый — тот, с кем хочется работать.
              </p>
              <p className="text-sky-300 text-sm mt-1">
                Докажите, что вы — хороший коллега и профессионал.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}