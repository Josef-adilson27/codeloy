import { DeveloperRating } from './types';
import { RatingCriteriaList } from './MarkCriteriaList';
import { FiMessageCircle, FiSend } from 'react-icons/fi';

interface RatingFormProps {
  ratings?: DeveloperRating;
  onRatingChange: (criteriaId: string, value: number) => void;
  onCommentChange: (comment: string) => void;
  onSubmit: () => void;
}

export const RatingForm = ({ ratings, onRatingChange, onCommentChange, onSubmit }: RatingFormProps) => {
  return (
    <>
      <div className="p-6">
        
        <RatingCriteriaList ratings={ratings} onRatingChange={onRatingChange} />

        {/* Комментарий */}
        <div className="mt-6 pt-4 border-t border-gray-800">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <FiMessageCircle className="w-4 h-4" />
            Комментарий (опционально)
          </label>
          <textarea
            value={ratings?.comment || ""}
            onChange={(e) => onCommentChange(e.target.value)}
            rows={3}
            placeholder="Напишите отзыв о работе разработчика..."
            className="w-full px-4 py-2.5 rounded-xl bg-gray-800/50 text-white border border-gray-700 focus:outline-none focus:border-blue-500 transition-all resize-none placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Кнопка отправки */}
      <div className="p-6 pt-0">
        <button
          onClick={onSubmit}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium hover:from-blue-500 hover:to-blue-400 transition-all flex items-center justify-center gap-2"
        >
          <FiSend className="w-4 h-4" />
          Отправить оценку для этого пользователя
        </button>
      </div>
    </>
  );
};