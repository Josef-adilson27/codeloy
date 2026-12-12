import { VoteDynamicPageContainer } from "@/components/votes/VoteDynamicPageContainer";

interface VoteDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function VoteDetailPage({ params }: VoteDetailPageProps) {
  const { id } = await params;
  return <VoteDynamicPageContainer voteId={id} />;
}
