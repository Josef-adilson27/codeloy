// components/vacancy/create/VacancyPreview.tsx
'use client';

import { X, Eye, MapPin, Briefcase, CheckCircle } from 'lucide-react';
import { useVacancyForm } from './VacancyFormContext';

export const VacancyPreview = () => {
  const { formData} = useVacancyForm();

  const previewData = {
    title: formData.title || 'Название вакансии',
    company: formData.company || 'Название компании',
    description: formData.description || 'Описание вакансии...',
    requirements: formData.requirements.length > 0 ? formData.requirements : ['Требование 1', 'Требование 2'],
    techStack: formData.techStack.length > 0 ? formData.techStack : ['React', 'TypeScript'],
    level: formData.level || 'Middle',
    salaryFrom: formData.salaryFrom || 100000,
    salaryTo: formData.salaryTo || 150000,
    location: formData.location || 'Москва',
    employmentType: formData.employmentType || 'full',
  };

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-5 mb-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Eye className="w-4 h-4 text-blue-400" />
          Предпросмотр вакансии
        </h3>
        <button
      
          className="text-gray-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3 bg-gray-900/50 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-bold text-white">{previewData.title}</h4>
            <p className="text-gray-400 text-sm">{previewData.company}</p>
          </div>
          <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium">
            {previewData.level}
          </span>
        </div>

        <div className="flex flex-wrap gap-3 text-sm">
          <span className="text-green-400 font-medium">
            {previewData.salaryFrom.toLocaleString()} - {previewData.salaryTo.toLocaleString()} ₽/мес
          </span>
          <span className="text-gray-500 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {previewData.location}
          </span>
          <span className="text-gray-500 flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5" />
            {previewData.employmentType === 'full' ? 'Полная' : 'Частичная'}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {previewData.techStack.slice(0, 5).map((tech) => (
            <span key={tech} className="px-2 py-0.5 bg-gray-700/50 text-gray-300 text-xs rounded">
              {tech}
            </span>
          ))}
          {previewData.techStack.length > 5 && (
            <span className="text-xs text-gray-500">+{previewData.techStack.length - 5}</span>
          )}
        </div>

        <p className="text-gray-400 text-sm line-clamp-2">{previewData.description}</p>

        <div className="flex items-center gap-2 text-xs text-green-400">
          <CheckCircle className="w-3.5 h-3.5" />
          Все обязательные поля заполнены
        </div>
      </div>
    </div>
  );
};