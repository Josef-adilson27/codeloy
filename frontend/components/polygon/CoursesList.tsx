import React from "react";
import { Course, levelLabels } from "./utils";
import Link from "next/link";
import { IconBase } from "react-icons";
import { FiArrowRight, FiLayers, FiUsers } from "react-icons/fi";

const CoursesList = ({ data }: { data: Course[] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {data.map((course) => {
        return (
          <Link
            key={course.id}
            href={`/profile/polygon/${course.slug}`}
            className={`group relative flex flex-col rounded-lg border bg-gray-900/60 p-5 transition-colors `}
          >
            {/* path label */}
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-gray-500">
                ~/courses/{course.slug}
              </span>
            </div>

            <div className="flex items-start gap-3 mb-3">
              <div className={`shrink-0 p-2 rounded-md `}>
                <IconBase className={`w-6 h-6 `} />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-lg leading-tight">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{course.tagline}</p>
              </div>
            </div>

            <p className="text-sm text-gray-400 line-clamp-2 mb-4">
              {course.description}
            </p>

            <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
              <span className="flex items-center gap-1.5">
                <FiLayers className="w-3.5 h-3.5" />
                {course.topics.length} тем
              </span>
              <span className="flex items-center gap-1.5">
                <FiUsers className="w-3.5 h-3.5" />
                {course.studentsCount.toLocaleString("ru-RU")}
              </span>
              <span className={`px-2 py-0.5 rounded border `}>
                {levelLabels[course.level]}
              </span>
            </div>

            <div className="mt-auto flex items-center gap-1.5 text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
              Открыть курс
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default CoursesList;
