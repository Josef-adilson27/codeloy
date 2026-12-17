import { ExperienceDynamicPageContainer } from "@/components/accounts/shared/experince/ExperienceDynamicPageContainer";

interface ExperienceDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ExperienceDetailPage({
  params,
}: ExperienceDetailPageProps) {
  const { id } = await params;
  return <ExperienceDynamicPageContainer experienceId={id} />
}
