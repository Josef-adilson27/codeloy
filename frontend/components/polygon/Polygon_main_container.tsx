import {  goldenCourses } from "./utils";
import GoldenCoursesList from "./GoldenCoursesList";


export default function CoursesPage() {
  return (
    <div className="min-h-screen  text-gray-100">
      <div className=" mx-auto  py-1">
        <div className="">
          <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            Экзамены, а не плейлисты
          </h1>
          <p className="mt-4 text-gray-400 max-w-xl">
            Каждый курс — рабочая директория с темами внутри. Заходишь,
            проходишь, синьор подтверждает, ничего лишнего.
          </p>
        </div>

        <GoldenCoursesList data={goldenCourses} />

        {/* <CoursesList data={courses} /> */}
      </div>
    </div>
  );
}
