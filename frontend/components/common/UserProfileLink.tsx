import Link from "next/link";
import React, { ReactNode } from "react";

const UserProfileLink = ({ children,userId }: { children: ReactNode, userId:string }) => {
  return (
    <Link key={userId} href={`search/user/${userId}`}>
      {children}
    </Link>
  );
};

export default UserProfileLink;
