"use client"
import { InviteRequestsList } from "@/components/join_requests/developer/InviteRequestsList";
import MentorRequests from "@/components/join_requests/mentor/MentorRequests";
import { JoinRequestsList } from "@/components/join_requests/teamlead/JoinRequestsList";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import Link from "next/link";
import React from "react";
import { FiArrowLeft } from "react-icons/fi";

const Page = () => {
  const { user } = useCurrentProfileUser();

  const render = () => {
    switch (user.role) {
      case "TEAMLEAD":
        return <JoinRequestsList />;
      case "DEVELOPER":
        return <InviteRequestsList />;
      case "MENTOR":
        return <MentorRequests />;
      default:
        return <RoleNotFound />;
    }
  };
  return <div>{render()}</div>;
};

export default Page;

const RoleNotFound = () => {
  return (
    <div className="flex flex-col items-center gap-5">
      <p>
        Кажется вы пока не установили роль, или вышли до того как его
        установили...
      </p>
      <Link href="/role_select">
        <PrimaryButton>
          <FiArrowLeft />
          Вернуться и установить
        </PrimaryButton>
      </Link>
    </div>
  );
};
