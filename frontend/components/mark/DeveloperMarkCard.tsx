// components/rating/DeveloperRatingCard.tsx

import { SubmittedState } from './SubmittedState';

import { DeveloperCardHeader } from './DeveloperCardHeader';

import { RatingForm } from './MarkForm';
import { User } from '@/api/auth/types';
import { DeveloperRating } from '@/api/project/types';



interface DeveloperRatingCardProps {
  user: User;
  ratings?: DeveloperRating;
  isSubmitted: boolean;
  averageRating: number;
  onRatingChange: (criteriaId: string, value: number) => void;
  onCommentChange: (comment: string) => void;
  onSubmit: () => void;
}

export const DeveloperRatingCard = ({
  user,
  ratings,
  isSubmitted,
  averageRating,
  onRatingChange,
  onCommentChange,
  onSubmit,
}: DeveloperRatingCardProps) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-all duration-300">
      {/* Заголовок карточки */}
      <DeveloperCardHeader user={user} isSubmitted={isSubmitted} averageRating={averageRating} />

      {!isSubmitted ? (
        <RatingForm
          ratings={ratings}
          onRatingChange={onRatingChange}
          onCommentChange={onCommentChange}
          onSubmit={onSubmit}
        />
      ) : (
        <SubmittedState averageRating={averageRating} />
      )}
    </div>
  );
};