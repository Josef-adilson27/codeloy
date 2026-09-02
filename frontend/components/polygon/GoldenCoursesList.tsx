import React from "react";
import { Course } from "./utils";
import Link from "next/link";
import { IconBase } from "react-icons";
import { FiAward, FiLayers, FiUsers } from "react-icons/fi";

const GoldenCoursesList = ({ data }: { data: Course[] }) => {
  return (
    <div className="mt-20 pb-10 mb-10 border-b bg border-gray-800">
      <div className="flex items-center gap-2 mb-2 bg">
        <FiAward className="w-5 h-5 text-amber-400" />
        <div className="font-mono text-sm flex items-center text-amber-400/80">
          <span>обязательное / теория /</span>
          <p className="py-3 ml-1">
            +<span className="ml-0">1</span> к рейтингу.
          </p>
        </div>
      </div>
      <h2 className="text-3xl font-bold tracking-tight">Золотой стандарт.</h2>

      <p className="mt-3 text-gray-400 max-w-xl">
        Что-то временно, а что-то вечно.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        {data
          .filter((c) => c.type === "golden")
          .map((course) => {
            return (
              <Link
                key={course.id}
                href={`/profile/polygon/${course.slug}`}
                className={`group relative flex flex-col rounded-lg border  bg-gradient-to-b from-amber-500/[0.04] to-transparent p-5 transition-colors `}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`shrink-0 p-2 rounded-md`}>
                    <IconBase className={`w-6 h-6 `} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-lg leading-tight">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {course.tagline}
                    </p>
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
                </div>

                <div className="mt-auto flex items-center gap-1.5 text-sm font-medium text-gray-400  group-hover:text-white transition-colors">
                  Открыть курс
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default GoldenCoursesList;
