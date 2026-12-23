import { PersonalProjectDynamicPageContainer } from "@/components/user_projects/personal_user_projects/PersonalProjectDynamicPageContainer";

interface PersonalProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PersonalProjectDetailPage({
  params,
}: PersonalProjectDetailPageProps) {
  const { id } = await params;
  return <PersonalProjectDynamicPageContainer projectId={id} />;
}