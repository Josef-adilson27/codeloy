// app/teamlead-profile/marks/page.tsx
"use client";
import { useState } from "react";

import { DeveloperRating } from "./types";
import { DeveloperRatingCard } from "./DeveloperMarkCard";
import { RatingHeader } from "./MarkHeader";
import { useTeamleadSetRatingForDeveloper } from "@/api/user/user.hooks";
import { MOCK_USERS } from "@/app/mocks";

export default function MarkMainContainer() {
  const [ratings, setRatings] = useState<Record<string, DeveloperRating>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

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
        comment: prev[userId]?.comment || "",
        teamleadId: "4545",
        projectId: "4545555555",
      },
    }));
  };

  const handleCommentChange = (userId: string, comment: string) => {
    setRatings((prev) => ({
      ...prev,
      [userId]: {
        ...prev[userId],
        userId,
        criteria: prev[userId]?.criteria || {},
        comment,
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
          {MOCK_USERS.map((user) => (
            <DeveloperRatingCard
              key={user.id}
              user={user}
              ratings={ratings[user.id]}
              isSubmitted={submitted[user.id]}
              averageRating={getAverageRating(user.id)}
              onRatingChange={(criteriaId, value) =>
                handleRatingChange(user.id, criteriaId, value)
              }
              onCommentChange={(comment) =>
                handleCommentChange(user.id, comment)
              }
              onSubmit={() => handleSubmit(user.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
