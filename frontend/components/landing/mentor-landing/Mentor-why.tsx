import React from 'react';

const reasons = [
  { icon: "🎯", title: "Поиск талантов", desc: "Присмотрите перспективных джунов для своей команды. Рекрутинг без CV и собеседований." },
  { icon: "🧠", title: "Прокачка скиллов", desc: "Делитесь опытом, структурируйте знания, прокачивайте навыки объяснения сложных вещей." },
  { icon: "🌟", title: "Статус эксперта", desc: "Получите верификацию и значок Эксперт в профиле. Признание сообщества." },
];

const MentorWhy = () => {
 return (
    <section className="py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Почему опытные разработчики{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              становятся менторами?
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="group bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-sky-500/20 rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
            >
              <div className="text-4xl mb-3">{reason.icon}</div>
              <h3 className="font-semibold text-foreground mb-2 group-hover:text-sky-400 transition-colors">
                {reason.title}
              </h3>
              <p className="text-sm text-muted-foreground">{reason.desc}</p>
            </div>
          ))}
        </div>
    </section>
  );
}

export default MentorWhy;
