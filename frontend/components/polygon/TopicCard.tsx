import React from "react";
import { Topic } from "./utils";
import { FiChevronRight } from "react-icons/fi";
import { IconType } from "react-icons";

const TopicCard = ({ topic, icon: Icon }: { topic: Topic; icon: IconType }) => {
  return (
    <div className="pb-4 last:pb-0">
      {/* Topic Card */}
      <div className="rounded-lg border border-gray-800 bg-gray-900/50 hover:border-gray-700 hover:bg-gray-900 transition-colors overflow-hidden">
        {/* Topic Header */}
        <div className="flex items-center gap-3 p-4">
          <div className={`shrink-0 p-2 rounded-md bg-gray-800/80 `}>
            <Icon />
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="font-medium text-gray-100 truncate">
              {topic.title}
            </h4>
            <p className="text-sm text-gray-500 truncate">
              {topic.description}
            </p>
          </div>
        </div>

        {/* Nested Themes */}
        {topic.themes.length > 0 && (
          <div className="border-t border-gray-800/70 bg-gray-950/40 px-4 py-3">
            <ul className="space-y-2">
              {topic.themes.map((theme, themeIdx) => (
                <li key={themeIdx} className="flex items-start gap-2.5 text-sm">
                  <span className="text-gray-600 mt-0.5 shrink-0">
                    <FiChevronRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-gray-400 hover:text-gray-200 transition-colors cursor-default">
                    {theme}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopicCard;