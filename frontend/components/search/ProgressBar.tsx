import { Project } from '@/app/types';
import React from 'react';

const ProgressBar = ({project}:{project:Project}) => {
    return (
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">Прогресс</span>
                <span className="text-white font-medium">{project.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
    );
}

export default ProgressBar;
