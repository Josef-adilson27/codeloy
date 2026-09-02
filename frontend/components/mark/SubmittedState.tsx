import { FaStar } from "react-icons/fa";

interface SubmittedStateProps {
  averageRating: number;
}

export const SubmittedState = ({ averageRating }: SubmittedStateProps) => {
  return (
    <div className="p-6 text-center">
      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <FaStar className="w-8 h-8 text-emerald-400 fill-emerald-400" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Спасибо за оценку!</h3>
        <p className="text-gray-400">Ваша оценка поможет разработчику расти и развиваться.</p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="text-sm text-gray-400">Средняя оценка:</span>
          <span className="text-2xl font-bold text-yellow-400">{averageRating}</span>
          <span className="text-sm text-gray-400">из 5</span>
        </div>
      </div>
    </div>
  );
};