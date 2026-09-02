// components/vacancy/create/VacancyStepIndicator.tsx
'use client';
import { FileText, Layers, Briefcase, User, CheckCircle } from 'lucide-react';
import { useVacancyForm } from './VacancyFormContext';


const STEPS = [
  { number: 1, label: 'Основное', icon: FileText },
  { number: 2, label: 'Требования', icon: Layers },
  { number: 3, label: 'Условия', icon: Briefcase },
  { number: 4, label: 'Контакты', icon: User },
];

export const VacancyStepIndicator = () => {
  const { step, setStep } = useVacancyForm();

  return (
    <div className="flex mb-8 bg-gray-800/30 rounded-xl p-1 border border-gray-700/30">
      {STEPS.map((s) => {
        const Icon = s.icon;
        const isActive = step === s.number;
        const isCompleted = step > s.number;

        return (
          <button
            key={s.number}
            onClick={() => setStep(s.number)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition
              ${isActive ? 'bg-blue-600 text-white' : ''}
              ${isCompleted ? 'text-green-400' : 'text-gray-500 hover:text-gray-300'}
            `}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{s.label}</span>
            {isCompleted && <CheckCircle className="w-3.5 h-3.5 text-green-400" />}
          </button>
        );
      })}
    </div>
  );
};