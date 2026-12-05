"use client";

import { useState } from "react";

import {
  useCreateExperience,
  useDeleteExperience,
  useGetExperience,
  useUpdateExperience,
} from "@/api/user/user.hooks";

import { ExperienceFormValues } from "@/schemas/experience.schema";

import { useModal } from "@/contexts/ModalContext";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { toast } from "sonner";
import { AccountExperienceSkeleton } from "@/components/skeletons/AccountSectionSkeletons";

import { FiBriefcase, FiPlus } from "react-icons/fi";
import { ProfileSectionWrapper_shared } from "../../shared/ProfileSectionWrapper_shared";
import { SharedEmptyState } from "../../shared/SharedEmptyState";
import { UserExperienceType } from "../../me/experience/types";
import { ExperienceList } from "../../me/experience/ExperienceList";
import { User } from "@/api/auth/types";

export const UserExperiencesSection = ({ user }: { user: User }) => {
  const experience = user.userExperience;

  const MS_IN_MONTH = 30.4375 * 24 * 60 * 60 * 1000;

  const plural = (n: number, forms: [string, string, string]): string => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return forms[0];
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14))
      return forms[1];
    return forms[2];
  };

  const calcTotalMonths = (list: UserExperienceType[]): number => {
    const now = Date.now();

    const intervals = list
      .map((e) => ({
        start: new Date(e.startDate).getTime(),
        end: e.isCurrent || !e.endDate ? now : new Date(e.endDate).getTime(),
      }))
      .filter(
        ({ start, end }) =>
          Number.isFinite(start) && Number.isFinite(end) && end >= start,
      )
      .sort((a, b) => a.start - b.start);

    let total = 0;
    let curStart: number | null = null;
    let curEnd = 0;

    for (const { start, end } of intervals) {
      if (curStart === null) {
        curStart = start;
        curEnd = end;
      } else if (start <= curEnd) {
        curEnd = Math.max(curEnd, end);
      } else {
        total += curEnd - curStart;
        curStart = start;
        curEnd = end;
      }
    }
    if (curStart !== null) total += curEnd - curStart;

    return Math.floor(total / MS_IN_MONTH);
  };

  return (
    <ProfileSectionWrapper_shared
      title="Опыт работы"
      subtitle={``}
      icon={FiBriefcase}
      headerAction={""}
    >
      {experience.length === 0 ? (
        <SharedEmptyState
          icon={FiBriefcase}
          title="Опыт пока не добавлен"
          subTitle=""
        />
      ) : (
        <ExperienceList experiences={experience} />
      )}
    </ProfileSectionWrapper_shared>
  );
};
