"use client"
import { ElementType } from "react";

export function SharedEmptyState({
  title,
  subTitle,
  icon: Icon,
}: {
  title: string;
  subTitle: string;
  icon: ElementType;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 rounded-2xl border border-dashed border-gray-800 bg-gray-900/30">
      <div className="w-14 h-14 rounded-full bg-gray-800/60 flex items-center justify-center">
        {Icon && <Icon className="w-4 h-4 text-blue-400 shrink-0" />}
      </div>
      <div className="text-center">
        <p className="text-gray-300 font-medium">{title}</p>
        <p className="text-sm text-gray-500 mt-0.5">{subTitle}</p>
      </div>
    </div>
  );
}
