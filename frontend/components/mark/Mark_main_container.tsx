// app/teamlead-profile/marks/page.tsx
"use client";
import { useState } from "react";
import { DeveloperRatingCard } from "./DeveloperMarkCard";
import { RatingHeader } from "./MarkHeader";
import { MOCK_USERS } from "@/app/mocks";
import {
  useGetProjectById,
  useTeamleadSetRatingForDeveloper,
} from "@/api/project/project.hooks";
import { DeveloperRating, ProjectParticipant } from "@/api/project/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";

export default function MarkMainContainer() {
  const [ratings, setRatings] = useState<Record<string, DeveloperRating>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const { user: teamlead, activeProject } = useAppUserData();

  const participants =
    activeProject?.participants
      .filter((p) => p.userId !== teamlead.id)
      .map((p) => p.user) ?? [];

  const teamleadSetRatingForDeveloper = useTeamleadSetRatingForDeveloper();

  const handleRatingChange = (
    userId: string,
    criteriaId: string,
    value: number,
  ) => {
    setRatings((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        userId,
        criteria: {
          ...prev[userId]?.criteria,
          [criteriaId]: value,
        },
        teamleadReview: prev[userId]?.teamleadReview || "",
        teamleadId: teamlead.id,
        projectId: activeProject?.id ?? '',
      },
    }));
  };

  const handleCommentChange = (userId: string, teamleadReview: string) => {
    setRatings((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        userId,
        criteria: prev[userId]?.criteria || {},
        teamleadReview,
      },
    }));
  };

  const handleSubmit = (userId: string) => {
    const rating = ratings[userId];
    if (!rating) return;

    teamleadSetRatingForDeveloper.mutateAsync(rating);

    console.log("Оценка для пользователя:", userId, rating);
    setSubmitted((prev) => ({ ...prev, [userId]: true }));
  };

  const getAverageRating = (userId: string): number => {
    const rating = ratings[userId];
    if (!rating) return 0;

    const values = Object.values(rating.criteria);
    if (values.length === 0) return 0;

    const sum = values.reduce((a, b) => a + b, 0);
    return Number((sum / values.length).toFixed(1));
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 ">
        <RatingHeader />
        <div className="space-y-6">
          {participants.map((user) => (
            <DeveloperRatingCard
              key={user.id}
              user={user}
              ratings={ratings[user.id]}
              isSubmitted={submitted[user.id]}
              averageRating={getAverageRating(user.id)}
              onRatingChange={(criteriaId, value) =>
                handleRatingChange(user.id, criteriaId, value)
              }
              onCommentChange={(teamledReview) =>
                handleCommentChange(user.id, teamledReview)
              }
              onSubmit={() => handleSubmit(user.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
