// app/employer/create-vacancy/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye } from "lucide-react";
import { VacancyStepIndicator } from "./VacancyStepIndicator";
import { VacancyPreview } from "./VacancyPreview";
import { VacancyForm } from "./VacancyForm";

export default function CreateVacancyPage() {
  const router = useRouter();
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Назад */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Назад
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Создание вакансии
            </h1>
            <p className="text-gray-400 mt-1">
              Заполните форму, чтобы опубликовать вакансию
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className="px-4 py-2 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 text-gray-300 rounded-lg transition flex items-center gap-2 mt-4 md:mt-0"
          >
            <Eye className="w-4 h-4" />
            Предпросмотр
          </button>
        </div>

        <VacancyStepIndicator />

        {showPreview && <VacancyPreview />}

        <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-6">
          <VacancyForm />
        </div>
      </div>
    </div>
  );
}
