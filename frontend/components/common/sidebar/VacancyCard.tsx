import { useState } from 'react';
import { ContactPerson } from './ContactPerson';

import { RequirementsSection } from './RequirementsSection';
import { Skills } from '@/components/vacancies/Skills';
import { TechStack } from '@/components/vacancies/TechStack';
import { VacancyHeader } from '@/components/vacancies/VacancyHeader';
import { SalaryMetrics } from '@/components/vacancies/SalaryMetrics';
import { Vacancy } from '@/types/vacancy';
import { Benefits } from './Benefits';

type VacancyCardProps = {
  vacancy: Vacancy;
  onApply?: (id: string) => void;
  onSave?: (id: string) => void;
  onShare?: (id: string) => void;
};

export const VacancyCard = ({
  vacancy,
  onApply,
  onSave,
  onShare,
}: VacancyCardProps) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(!isSaved);
    onSave?.(vacancy.id);
  };

  return (
    <div className="mx-auto bg-gray-900/90 border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl shadow-black/20">
      {/* Хедер */}
      <div className="p-6 border-b border-gray-700/50">
        <VacancyHeader
          vacancy={vacancy}
          onSave={handleSave}
          onShare={onShare || (() => {})}
          isSaved={isSaved}
        />
        <SalaryMetrics vacancy={vacancy} />
      </div>

      {/* Основное содержание */}
      <div className="p-6 space-y-6">
        {/* Описание */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
            О вакансии
          </h3>
          <p className="text-gray-300 leading-relaxed">{vacancy.description}</p>
        </div>

        {/* Технологии */}
        <TechStack items={vacancy.techStack} />

        {/* Навыки */}
        <Skills items={vacancy.skills} />

        {/* Требования и обязанности */}
        <RequirementsSection
          requirements={vacancy.requirements}
          responsibilities={vacancy.responsibilities}
        />

        {/* Бенефиты */}
        <Benefits items={vacancy.benefits} />
      </div>

      {/* Футер */}
      <div className="p-6 border-t border-gray-700/50 bg-gray-800/20">
        <ContactPerson contact={vacancy.contactPerson} />
      </div>
    </div>
  );
};