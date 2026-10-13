// components/rating/RatingCriteriaList.tsx

import { DeveloperRating } from "@/api/project/types";
import { RatingCriteria } from "./MarkCriteria";
import { CRITERIA_LIST } from "./consts";

interface RatingCriteriaListProps {
  ratings?: DeveloperRating;
  onRatingChange: (criteriaId: string, value: number) => void;
}

export const RatingCriteriaList = ({
  ratings,
  onRatingChange,
}: RatingCriteriaListProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {CRITERIA_LIST.map((criteria) => (
        <RatingCriteria
          key={criteria.id}
          id={criteria.id}
          label={criteria.label}
          description={criteria.description}
          icon={criteria.icon}
          value={ratings?.criteria[criteria.id] || 0}
          onChange={(value) => onRatingChange(criteria.id, value)}
        />
      ))}
    </div>
  );
};
