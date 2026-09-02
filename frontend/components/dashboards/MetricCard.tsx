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
    <div className="rounded-lg p-4 max-[375px]:p-2 card-primary max-sm:bg  ">
      <div className="flex items-center justify-between mb-2">
        <div className={`p-2 rounded-lg  ${colorClasses[color]}`}>{icon}</div>
      </div>
      <p className="text-lg font-bold ">{value}</p>
      <p className="text-sm text-foreground-muted  mt-1">{label}</p>
      <p className="text-xs text-foreground-muted">{subtext}</p>
    </div>
  );
};

export default MetricCard;
