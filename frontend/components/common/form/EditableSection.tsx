// components/ui/EditableSection.tsx
"use client";
import { ElementType, ReactNode } from "react";


interface EditableSectionProps {
  title: string;
  icon?: ElementType;
  children: ReactNode;
  className?: string;
}

export const EditableSection = ({
  title,
  icon: Icon,
  children,
  className = "",
}: EditableSectionProps) => {
  return (
    <div className={`card-primary max-sm:p-1 overflow-hidden ${className}`}>
      <div className="p-5 border-b border-gray-800">
        <h3 className="text-white font-semibold flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4 text-blue-400" />}
          {title}
        </h3>
      </div>
      <div className="p-5 max-sm:p-1 max-sm:py-5 space-y-5">{children}</div>
    </div>
  );
};
