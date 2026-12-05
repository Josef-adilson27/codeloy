"use client";
import { Education, User } from "@/api/auth/types";

import { FiBriefcase } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";
import { ProfileSectionWrapper_shared } from "../../shared/ProfileSectionWrapper_shared";
import { SharedEmptyState } from "../../shared/SharedEmptyState";

export const hasEducationData = (e: Partial<Education>) =>
  Boolean(e.institution || e.specialization || e.degree || e.fieldOfStudy);

export const EducationSection_shared = ({ user }: { user: User }) => {
  const hasEducation = hasEducationData(user.education);
  const education = user.education;

  const startDate = user.education.startDate
    ? String(education.startDate).split("T")[0]
    : "";

  const endDate = education.endDate
    ? String(education.endDate).split("T")[0]
    : "";

  return (
    <ProfileSectionWrapper_shared
      title="Опыт работы"
      subtitle={`jj`}
      icon={FiBriefcase}
      headerAction={""}
    >
      {hasEducation ? (
        <>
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

          {/* Дополнительная информация */}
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
                {startDate || "—"}
                {" — "}
                {education.isCurrent ? "по настоящее время" : endDate || "—"}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-gray-500">Средний балл</dt>
              <dd className="text-sm text-gray-200 mt-0.5 tabular-nums">
                {education.grade || "—"}
              </dd>
            </div>
          </dl>

          {/* Описание */}
          {education.description && (
            <div className="pt-3 border-t border-gray-800/80">
              <p className="text-xs text-gray-500 mb-1">Описание</p>

              <p className="text-sm text-gray-300 whitespace-pre-line">
                {education.description}
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          <SharedEmptyState
            icon={FaGraduationCap}
            title="Образование пока не добавлено"
            subTitle=""
          />
        </>
      )}
    </ProfileSectionWrapper_shared>
  );
};
