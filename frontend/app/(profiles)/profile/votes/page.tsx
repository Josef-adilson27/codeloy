import VotesPagesSkeleton from "@/components/skeletons/VotesPagesSkeleton";
import VotingMainContainer from "@/components/votes/Votes_main_container.";
import React from "react";

const Page = () => {
  const isLoading = false;

  if (isLoading) {
    return <VotesPagesSkeleton />;
  }
  return (
    <div>
      <VotingMainContainer />
    </div>
  );
};

export default Page;
