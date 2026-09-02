import Link from 'next/link';
import { FaAward, FaChevronLeft } from 'react-icons/fa6';

export const RatingHeader = () => {
  return (
    <div className="mb-8">
      <Link
        href="/profile"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
      >
        <FaChevronLeft className="w-4 h-4" />
        Назад к проекту
      </Link>
      
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-3">
          <FaAward className="w-8 h-8 text-yellow-400" />
          Оценка участников проекта
        </h1>
        <p className="text-gray-400">
          Оцените вклад каждого разработчика в проект по шкале от 1 до 5
        </p>
        <Link href="/profile/marks/how_to_mark">
          <div className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors mt-8">
            <p>Подробнее как оценивать тут</p>
          </div>
        </Link>
      </div>
    </div>
  );
};