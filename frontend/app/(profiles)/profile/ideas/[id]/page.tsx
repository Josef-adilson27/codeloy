import React from "react";
interface ArticleDetailPageProps {
  params: Promise<{ id: string }>;
}
const Page = async ({ params }: ArticleDetailPageProps) => {
  const { id } = await params;
  return <div>
    
  </div>;
};

export default Page;
