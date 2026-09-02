

import { ProjectParticipant } from '@/api/project/types';
import Image from 'next/image';
import React from 'react';
import { FiStar } from 'react-icons/fi';
import { LuCrown } from 'react-icons/lu';

function TeamleadCard({ teamlead }: { teamlead: ProjectParticipant}) {
  
  return (
    <div className="bg-gradient-to-r from-blue-600/10 to-transparent rounded-lg p-3 border border-blue-500/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Аватар */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden">
              <Image
                className="w-full h-full object-cover"
                alt={teamlead.user.name}
                width={40}
                height={40}
                src={teamlead.user.avatar}
                unoptimized
              />
            </div>
          </div>

          {/* Информация */}
          <div>
            <div className="flex items-center gap-2">
              <p className="font-medium text-white">{teamlead.user.name}</p>
              <span className="px-1.5 py-0.5 text-[10px] font-medium bg-blue-600/20 text-blue-400 rounded-full">
                Тимлид
              </span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <FiStar className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="text-xs text-gray-400">{teamlead.user.rating}</span>
            </div>
          </div>
        </div>

        <LuCrown className="w-5 h-5 text-yellow-500/70" />
      </div>
    </div>
  );
}

export default TeamleadCard;
