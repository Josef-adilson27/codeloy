import { UserRole } from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";

import React, { ReactNode } from "react";


const ForCertainRole = ({
  children,
  role,
}: {
  role: UserRole;
  children: ReactNode;
}) => {
  const { user } = useAppUserData();
  return <div>{
    user.role == role ? children : null
    }</div>;
};

export default ForCertainRole;
