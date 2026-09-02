
import React from 'react';

const testimonials = [
  { name: "Алексей", role: "Tech Lead, 12 лет опыта", text: "Приятно видеть, как ребята растут. Иногда достаточно одного комментария, чтобы человек перестал делать типовую ошибку.", rating: 5 },
  { name: "Елена", role: "Solutions Architect, 15 лет опыта", text: "Нашла двух толковых джунов, которые через полгода присоединились к нашей команде. Лучший рекрутинг — без CV.", rating: 5 },
];

const MentorExample = () => {
return (
    <section className="py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Как выглядит{" "}
              <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
                менторство?
              </span>
            </h2>
          </div>

          <div className="group bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-sky-500/20 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center">
                <span className="text-sky-500 text-lg">👨‍🏫</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">Алексей, Ментор</p>
                <p className="text-xs text-muted-foreground">оставил совет в проекте Task Manager</p>
              </div>
            </div>

            <div className="bg-sky-500/5 rounded-lg p-4 mb-3 border border-sky-500/10">
              <p className="text-foreground text-sm">
                Ребята, вы используете вложенные циклы для поиска. Посмотрите в
                сторону Map или Set — это ускорит код с O(n²) до O(n).
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="text-sky-500">👍 12</span>
              <span>тимлид отметил как полезное</span>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Вот и всё. Никаких созвонов и обязательств.
          </p>
        </div>

    </section>
)
}


export default MentorExample;
