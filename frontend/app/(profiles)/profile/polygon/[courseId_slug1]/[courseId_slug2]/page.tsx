import React, { use } from "react";

export default function Page({
  params,
}: {
  params: Promise<{ courseId_slug2: string }>;
}) {
  const { courseId_slug2 } = use(params);

  return <div>
    
  </div>;
}
