import { TeamDetailContainer } from "@/components/teams/TeamDetailContainer";

interface TeamDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function TeamDetailPage({ params }: TeamDetailPageProps) {
  const { id } = await params;
  return <TeamDetailContainer teamId={id} />;
}
