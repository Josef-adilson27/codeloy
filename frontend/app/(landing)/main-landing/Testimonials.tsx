"use client";

import { FaStar } from "react-icons/fa6";



const testimonials = [
  {
    name: "Алексей Иванов",
    role: "Junior Frontend Developer",
    content:
      "После 3 месяцев на платформе я получил реальный опыт работы в команде. Меня взяли на работу в IT-компанию благодаря проекту из портфолио!",
    rating: 5,
    avatar: "А",
  },
  {
    name: "Мария Соколова",
    role: "Team Lead Trainee",
    content:
      "Платформа дала мне возможность попробовать себя в роли тимлида без риска для реального проекта. Обратная связь от менторов бесценна.",
    rating: 5,
    avatar: "М",
  },
  {
    name: "Дмитрий Петров",
    role: "Senior Backend Developer",
    content:
      "Приятно видеть, как растут молодые специалисты. Нашел несколько талантливых джунов в свою команду через платформу.",
    rating: 5,
    avatar: "Д",
  },
];

export function Testimonials() {
  return (
    <section className=" relative overflow-hidden  ">
      {/* Фоновый градиент */}
      <div className="absolute inset-0 " />

      <div className="container mx-auto  relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold  text-foreground">
            Что говорят{" "}
            <span className="text-blue">
              участники
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Уже более 50 разработчиков получили реальный опыт на нашей платформе
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-langing-border  rounded-xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
            >
              {/* Эффект свечения при ховере */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-sky-500/5 via-transparent to-sky-500/5" />

              {/* Кавычки (декоративный элемент) */}
              <div className="absolute top-4 right-4 text-4xl font-serif text-sky-500/10 group-hover:text-sky-500/20 transition"></div>

              {/* Звезды рейтинга */}
              <div className="flex gap-1 mb-4 relative">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="w-4 h-4 fill-sky-500 text-sky-500" />
                ))}
              </div>

              {/* Текст отзыва */}
              <p className="text-foreground-muted mb-4 leading-relaxed relative z-10">
                {testimonial.content}
              </p>

              {/* Информация об авторе */}
              <div className="flex items-center gap-3  text-foreground-muted mt-4 pt-4 border-t border-sky-500/10">
                {/* Аватар */}
                <div className="relative">
                  <div className="absolute inset-0 rounded-full  blur-sm group-hover:blur-md transition" />
                  <div className="relative w-10 h-10 rounded-full  bg-icon-landing-blue  flex items-center justify-center text-blue font-semibold  border border-langing-border group-hover:scale-110 transition-transform duration-300">
                    {testimonial.avatar}
                  </div>
                </div>

                {/* Имя и роль */}
                <div>
                  <div className="font-semibold text-foreground-muted group-hover:text-sky-400 transition-colors">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>

              {/* Декоративная линия внизу */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-1/3 h-0.5 bg-gradient-to-r from-sky-500/0 via-sky-500/50 to-sky-500/0 transition-all duration-300 rounded-full" />
            </div>
          ))}
        </div>

    
      </div>
    </section>
  );
}
