import Link from "next/link";
import React, { ReactNode } from "react";

const UserProfileLink = ({
  children,
  userId,
}: {
  children: ReactNode;
  userId: string;
}) => {
  return (
    <Link
      href={`/profile/search/user/${userId}`}
      className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
    >
      {children}
    </Link>
  );
};

export default UserProfileLink;
