"use client";

import {
  FiClock,
  FiEdit2,
  FiLayers,
  FiMapPin,
  FiTrash2,
} from "react-icons/fi";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import {
  ProfileEntityCard,
  type ProfileEntityCardField,
} from "../layout/ProfileEntityCard";
import { UserExperienceType } from "./types";
import { calculateDuration, formatPeriod } from "./utils";

interface ExperienceCardProps {
  experience: UserExperienceType;
  onEdit?: (exp: UserExperienceType, id: string) => void;
  onDelete?: (id: string) => void;
  extraFields?: ProfileEntityCardField[];
}

export const ExperienceCard = ({
  experience,
  onEdit,
  onDelete,
  extraFields = [],
}: ExperienceCardProps) => {
  const canManage = Boolean(onEdit || onDelete);
  const detailHref = experience.id
    ? `/profile/experience/${experience.id}`
    : null;

  const periodLabel = formatPeriod(
    experience.startDate,
    experience.endDate,
    experience.isCurrent,
  );
  const durationLabel = calculateDuration(
    experience.startDate,
    experience.isCurrent ? undefined : experience.endDate,
  );

  const metaItems = [
    periodLabel,
    experience.isCurrent ? (
      <span className="text-emerald-400 font-medium">Текущее место</span>
    ) : null,
  ];

  const headerAction = canManage ? (
    <div className="flex items-center gap-1 h-8 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity">
      {onEdit && experience.id && (
        <button
          type="button"
          onClick={() => onEdit(experience, experience.id!)}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/[0.06] text-gray-400 hover:text-white transition cursor-pointer"
          title="Редактировать"
          aria-label={`Редактировать ${experience.companyName}`}
        >
          <FiEdit2 className="w-4 h-4" />
        </button>
      )}
      {onDelete && experience.id && (
        <button
          type="button"
          onClick={() => onDelete(experience.id!)}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-rose-500/10 text-gray-400 hover:text-rose-400 transition cursor-pointer"
          title="Удалить"
          aria-label={`Удалить ${experience.companyName}`}
        >
          <FiTrash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  ) : undefined;

  const footerFields: ProfileEntityCardField[] = [
    {
      id: "duration",
      icon: <FiClock className="w-3.5 h-3.5" />,
      value: durationLabel,
      title: "Длительность работы",
    },
    ...(experience.location
      ? [
          {
            id: "location",
            icon: <FiMapPin className="w-3.5 h-3.5" />,
            value: experience.location,
            title: "Локация",
          },
        ]
      : []),
    ...(experience.techStack && experience.techStack.length > 0
      ? [
          {
            id: "tech-count",
            icon: <FiLayers className="w-3.5 h-3.5" />,
            value: experience.techStack.length,
            title: "Технологий в стеке",
          },
        ]
      : []),
    ...extraFields,
  ];

  return (
    <ProfileEntityCard
      href={detailHref}
      metaItems={metaItems}
      title={experience.position}
      subtitle={experience.companyName}
      headerAction={headerAction}
      middleSlot={
        experience.techStack && experience.techStack.length > 0 ? (
          <CardTechStackList
            techStack={experience.techStack}
            emptyText={null}
          />
        ) : undefined
      }
      footerFields={footerFields}
    />
  );
};
