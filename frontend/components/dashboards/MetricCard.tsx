import React from "react";

const MetricCard = ({
  icon,
  label,
  value,
  subtext,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext: string;
  color: "primary" | "green" | "accent" | "yellow";
}) => {
  const colorClasses = {
    primary: "bg-blue-500/10 text-white",
    green: "bg-green-500/10 text-green-500",
    accent: "bg-red-500/10 text-red-500",
    yellow: "bg-yellow-500/10 text-yellow-500",
  };
  return (
    <div className="rounded-lg p-4 flex flex-col items-center gap-5   max-[375px]:p-2  max-sm:bg  ">
      <div className={`p-2 rounded-lg  w-8 ${colorClasses[color]}`}>{icon}</div>
      <p className="text-lg font-bold  text-center ">{value}</p>
      <p className="text-xs text-foreground-muted text-center ">{subtext}</p>
    </div>
  );
};

export default MetricCard;
