import CoursesPage from "@/components/polygon/Polygon_main_container";
import PolygonPagesSkeleton from "@/components/skeletons/PolygonPagesSkeleton";
import React from "react";

const Page = () => {
  const isLoading = false
  if(isLoading){
    return <PolygonPagesSkeleton/>
  }
  return (
    <div>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Тренировки</h1>
          <p className="text-gray-400 mt-1">
            Прокачай навыки, подготовься к собеседованию и стань лучшим
            разработчиком
          </p>
        </div>
        <CoursesPage />
      </div>
    </div>
  );
};

export default Page;
