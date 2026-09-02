// components/vacancy/create/VacancyStepConditions.tsx
'use client';

import { useVacancyForm } from './VacancyFormContext';
import { VacancyTagsInput } from './VacancyTagsInput';

export const VacancyStepConditions = () => {
  const { formData, handleChange, handleNumberChange, addItem, removeItem } = useVacancyForm();

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Зарплата от (₽) *
          </label>
          <input
            type="number"
            name="salaryFrom"
            value={formData.salaryFrom || ''}
            onChange={handleNumberChange}
            placeholder="100000"
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Зарплата до (₽) *
          </label>
          <input
            type="number"
            name="salaryTo"
            value={formData.salaryTo || ''}
            onChange={handleNumberChange}
            placeholder="150000"
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Локация *
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Москва, Санкт-Петербург..."
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Тип занятости
          </label>
          <select
            name="employmentType"
            value={formData.employmentType}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option value="full">Полная занятость</option>
            <option value="part">Частичная занятость</option>
            <option value="project">Проектная работа</option>
            <option value="internship">Стажировка</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Формат работы
          </label>
          <select
            name="locationType"
            value={formData.locationType}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option value="remote">Удаленно</option>
            <option value="office">В офисе</option>
            <option value="hybrid">Гибрид</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Уровень
          </label>
          <select
            name="level"
            value={formData.level}
            onChange={handleChange}
            className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option value="Junior">Junior</option>
            <option value="Middle">Middle</option>
            <option value="Senior">Senior</option>
            <option value="Lead">Lead</option>
            <option value="Architect">Architect</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Опыт работы (лет)
        </label>
        <input
          type="number"
          name="experience"
          value={formData.experience || ''}
          onChange={handleNumberChange}
          placeholder="3"
          className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        />
      </div>

      <VacancyTagsInput
        label="Бонусы и преимущества"
        placeholder="ДМС, обучение, релокация..."
        items={formData.benefits}
        onAdd={(value) => addItem('benefits', value)}
        onRemove={(index) => removeItem('benefits', index)}
        color="green"
      />
    </div>
  );
};