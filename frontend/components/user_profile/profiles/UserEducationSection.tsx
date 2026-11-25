"use client";

import { Education } from "@/api/auth/types";
import { EditableSection } from "@/components/common/form/EditableSection";
import { LuGraduationCap } from "react-icons/lu";

export const UserEducationSection = ({
  education,
}: {
  education?: Education | Record<string, unknown> | null;
}) => {
  const e = (education && typeof education === "object" ? education : {}) as Partial<Education>;

  const hasEducation = Boolean(
    e.institution || e.specialization || e.degree || e.fieldOfStudy,
  );

  const startDate = e.startDate ? String(e.startDate).split("T")[0] : "";
  const endDate = e.endDate ? String(e.endDate).split("T")[0] : "";

  return (
    <EditableSection
      title="Образование"
      subtitle="Вуз, направление подготовки и сроки обучения"
      icon={LuGraduationCap}
    >
      {hasEducation ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="text-base font-semibold text-white">
                {e.institution || "Учебное заведение не указано"}
              </h4>
              {(e.degree || e.specialization) && (
                <p className="text-sm text-gray-300 mt-0.5">
                  {[e.degree, e.specialization].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>
            {e.isCurrent ? (
              <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Учусь сейчас
              </span>
            ) : (
              e.graduated && (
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
                {e.fieldOfStudy || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Период</dt>
              <dd className="text-sm text-gray-200 mt-0.5 tabular-nums">
                {startDate || "—"}
                {" — "}
                {e.isCurrent ? "по настоящее время" : endDate || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-gray-500">Средний балл</dt>
              <dd className="text-sm text-gray-200 mt-0.5 tabular-nums">
                {e.grade || "—"}
              </dd>
            </div>
          </dl>

          {e.description && (
            <div className="pt-3 border-t border-gray-800/80">
              <p className="text-xs text-gray-500 mb-1">Описание</p>
              <p className="text-sm text-gray-300 whitespace-pre-line">
                {e.description}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center text-center py-8 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
          <div className="w-11 h-11 rounded-full bg-gray-800/80 flex items-center justify-center mb-3">
            <LuGraduationCap className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-sm font-medium text-gray-200">
            Образование не указано
          </p>
          <p className="text-xs text-gray-500 mt-1 max-w-xs">
            Пользователь ещё не заполнил сведения об образовании
          </p>
        </div>
      )}
    </EditableSection>
  );
};
