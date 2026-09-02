import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import React, { ReactNode } from "react";
import { UserRole } from "@/types/user";

const ForCertainRole = ({
  children,
  role,
}: {
  role: UserRole;
  children: ReactNode;
}) => {
  const { user } = useCurrentProfileUser();
  return <div>{
    user.role == role ? children : null
    }</div>;
};

export default ForCertainRole;
