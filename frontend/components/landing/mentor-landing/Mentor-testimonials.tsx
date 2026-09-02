import { StarIcon } from 'lucide-react';
import React from 'react';

const testimonials = [
  { name: "Алексей", role: "Tech Lead, 12 лет опыта", text: "Приятно видеть, как ребята растут. Иногда достаточно одного комментария, чтобы человек перестал делать типовую ошибку.", rating: 5 },
  { name: "Елена", role: "Solutions Architect, 15 лет опыта", text: "Нашла двух толковых джунов, которые через полгода присоединились к нашей команде. Лучший рекрутинг — без CV.", rating: 5 },
];

const MentorTestimonials = () => {
return (
    <section className="py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Что говорят{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              менторы
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((review, i) => (
            <div
              key={i}
              className="group bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-sky-500/20 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <StarIcon key={j} className="w-4 h-4 fill-sky-500 text-sky-500" />
                ))}
              </div>
              <p className="text-foreground text-sm mb-4">{review.text}</p>
              <div className="border-t border-sky-500/10 pt-3">
                <p className="font-semibold text-foreground text-sm group-hover:text-sky-400 transition-colors">
                  {review.name}
                </p>
                <p className="text-xs text-muted-foreground">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
    </section>
  );
}

export default MentorTestimonials;
