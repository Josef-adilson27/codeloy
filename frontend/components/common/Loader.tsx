// components/PulseRingLoader.tsx
import React from "react";

interface PulseRingLoaderProps {
  size?: "sm" | "md" | "lg";
  color?: string;
}

const sizeMap = {
  sm: "w-12 h-12",
  md: "w-20 h-20",
  lg: "w-32 h-32",
};

export const Loader: React.FC<PulseRingLoaderProps> = ({
  size = "md",
  color = "border-indigo-500",
}) => {
  return (
    <div className="w-full flex flex-col items-center justify-center py-16 px-4">
      <div className="relative">
        <div className="p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent" />
          <p className="mt-2 text-gray-400">Загрузка...</p>
        </div>
      </div>
    </div>
  );
};
