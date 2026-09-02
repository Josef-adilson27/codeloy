// components/rating/DeveloperCardHeader.tsx
import { User } from '@/types/user';
import Image from 'next/image';
import { FaBriefcase } from 'react-icons/fa';
import { FaCode, FaStar } from 'react-icons/fa6';


interface DeveloperCardHeaderProps {
  user: User;
  isSubmitted: boolean;
  averageRating: number;
}

export const DeveloperCardHeader = ({ user, isSubmitted, averageRating }: DeveloperCardHeaderProps) => {
  return (
    <div className="p-6 border-b border-gray-800 bg-gradient-to-r from-white/5 to-transparent">
      <div className="flex items-center gap-4">
        {/* Аватар */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
            <Image
              width={64}
              height={64}
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
    
        </div>

        {/* Информация */}
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-xl font-bold text-white">{user.name}</h2>
            <span className="px-2 py-0.5 text-xs rounded-full bg-blue-500/20 text-blue-400">
              {user.role}
            </span>
            {isSubmitted && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-500/20 text-emerald-400 flex items-center gap-1">
                <FaStar className="w-3 h-3 fill-emerald-400" />
                Оценено
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <FaBriefcase className="w-3.5 h-3.5" />
              <span>{user.experience}</span>
            </div>
            <div className="flex items-center gap-1">
              <FaCode className="w-3.5 h-3.5" />
              <span>{user.techStack[0]}</span>
            </div>
          </div>
        </div>

        {/* Средняя оценка */}
        {!isSubmitted && averageRating > 0 && (
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-400">{averageRating}</div>
            <div className="text-xs text-gray-500">средняя оценка</div>
          </div>
        )}
      </div>
    </div>
  );
};