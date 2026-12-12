import { VoteEditorPageContainer } from "@/components/votes/VoteEditorPageContainer";

interface EditVotePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditVotePage({ params }: EditVotePageProps) {
  const { id } = await params;
  console.log(id);
  return <VoteEditorPageContainer voteId={id} />;
}
