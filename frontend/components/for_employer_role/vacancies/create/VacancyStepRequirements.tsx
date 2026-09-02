// components/vacancy/create/VacancyStepRequirements.tsx
'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useVacancyForm } from './VacancyFormContext';
import { VacancyTagsInput } from './VacancyTagsInput';

export const VacancyStepRequirements = () => {
  const { formData, addItem, removeItem } = useVacancyForm();

  return (
    <div className="space-y-5">
      <VacancyTagsInput
        label="Требования *"
        placeholder="Опыт работы с React от 3 лет"
        items={formData.requirements}
        onAdd={(value) => addItem('requirements', value)}
        onRemove={(index) => removeItem('requirements', index)}
        color="gray"
      />

      <VacancyTagsInput
        label="Обязанности *"
        placeholder="Разработка и поддержка сервисов"
        items={formData.responsibilities}
        onAdd={(value) => addItem('responsibilities', value)}
        onRemove={(index) => removeItem('responsibilities', index)}
        color="gray"
      />

      <VacancyTagsInput
        label="Стек технологий"
        placeholder="React, TypeScript, Node.js..."
        items={formData.techStack}
        onAdd={(value) => addItem('techStack', value)}
        onRemove={(index) => removeItem('techStack', index)}
        color="blue"
      />
    </div>
  );
};