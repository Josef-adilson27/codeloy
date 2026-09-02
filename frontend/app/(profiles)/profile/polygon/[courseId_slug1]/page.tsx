// app/courses/[slug]/page.tsx
"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiPlay,
  FiFileText,
  FiCode,
  FiCheck,
  FiClock,
  FiChevronRight,
} from "react-icons/fi";
import { usePathname } from "next/navigation";
import { use } from "react";
import {
  getCourseBySlug,
  levelLabels,
  TopicType,
} from "@/components/polygon/utils";
import { BackButton } from "@/components/ui/BackButton";
import TopicCard from "@/components/polygon/TopicCard";
import TopicContainer from "@/components/polygon/TopicContainer";


export default function Page({
  params,
}: {
  params: Promise<{ courseId_slug1: string }>;
}) {
  const { courseId_slug1 } = use(params);

  const course = getCourseBySlug(courseId_slug1);
  if (!course) notFound();


  return (
 <div className="min-h-screen text-gray-100">
 <TopicContainer course={course}/>
</div>
  );
}
