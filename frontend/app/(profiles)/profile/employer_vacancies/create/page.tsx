// app/employer/create-vacancy/page.tsx
"use client";

import CreateVacancyPage from "@/components/for_employer_role/vacancies/create/CreateVacancyPage";
import { VacancyForm } from "@/components/for_employer_role/vacancies/create/VacancyForm";
import { VacancyFormProvider } from "@/components/for_employer_role/vacancies/create/VacancyFormContext";

export default function Page() {
  return (
    <div className="min-h-screen  text-gray-200 py-8 px-4">
          <VacancyFormProvider>  {/* 👈 ОБЕРНИ В ПРОВАЙДЕР */}
      <div className="min-h-screen  text-gray-200 py-8 px-4">
        <div className="mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-white">Создание вакансии</h1>
          <VacancyForm />
        </div>
      </div>
    </VacancyFormProvider>
    </div>
  );
}
