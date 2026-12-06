"use client";

import { EducationFormValues } from "@/schemas/education.schema";

export const ProfileEducationView = ({
  education,
}: {
  education: EducationFormValues;
}) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="text-base font-semibold text-white">
            {education.institution || "Учебное заведение не указано"}
          </h4>
          {(education.degree || education.specialization) && (
            <p className="text-sm text-gray-300 mt-0.5">
              {[education.degree, education.specialization]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>

        {education.isCurrent ? (
          <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            Учусь сейчас
          </span>
        ) : (
          education.graduated && (
            <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-500/15 text-blue-400 border border-blue-500/30">
              Окончил
            </span>
          )
        )}
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-3 border-t border-gray-800/80">
        <div>
          <dt className="text-xs text-gray-500">Направление</dt>
          <dd className="text-sm text-gray-200 mt-0.5">
            {education.fieldOfStudy || "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Период</dt>
          <dd className="text-sm text-gray-200 mt-0.5 tabular-nums">
            {education.startDate || "—"}
            {" — "}
            {education.isCurrent
              ? "по настоящее время"
              : education.endDate || "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-gray-500">Средний балл</dt>
          <dd className="text-sm text-gray-200 mt-0.5 tabular-nums">
            {education.grade || "—"}
          </dd>
        </div>
      </dl>

      {education.description && (
        <div className="pt-3 border-t border-gray-800/80">
          <p className="text-xs text-gray-500 mb-1">Описание</p>
          <p className="text-sm text-gray-300 whitespace-pre-line">
            {education.description}
          </p>
        </div>
      )}
    </div>
  );
};
