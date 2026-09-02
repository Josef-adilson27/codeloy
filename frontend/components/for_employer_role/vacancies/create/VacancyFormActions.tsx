// components/vacancy/create/VacancyFormActions.tsx
'use client';

import { Send } from 'lucide-react';
import { useVacancyForm } from './VacancyFormContext';

export const VacancyFormActions = () => {
  const { step, setStep, isSubmitting, setIsSubmitting, formData } = useVacancyForm();

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.title.trim() && formData.company.trim() && formData.description.trim();
      case 2:
        return formData.requirements.length > 0 && formData.responsibilities.length > 0;
      case 3:
        return formData.salaryFrom > 0 && formData.location.trim();
      default:
        return true;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('📝 Создана вакансия:', formData);
    setIsSubmitting(false);
  };

  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-700/30">
      <button
        type="button"
        onClick={() => setStep(Math.max(1, step - 1))}
        className="px-5 py-2 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 rounded-lg transition disabled:opacity-50"
        disabled={step === 1}
      >
        Назад
      </button>

      <div className="flex gap-3">
        {step < 4 && (
          <button
            type="button"
            onClick={() => setStep(Math.min(4, step + 1))}
            disabled={!isStepValid()}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Далее
          </button>
        )}

        {step === 4 && (
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={isSubmitting || !isStepValid()}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                Публикация...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Опубликовать
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};