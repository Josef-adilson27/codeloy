import React from "react";
import { useParams } from "next/navigation";
import { useGetUserById } from "@/api/user/user.hooks";

const MentorProfileMainContainer = () => {
  const params = useParams();
  const { data } = useGetUserById(params.id as string);

  return <div>devee</div>;
};

export default MentorProfileMainContainer;
