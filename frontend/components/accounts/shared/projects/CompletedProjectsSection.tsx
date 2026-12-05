import { useAppUserData } from "@/contexts/AppUserDataContext";
import { UserProjects } from "./UserProjects";
import { UserPersonalProjects } from "./UserPersonalProjects";
import { User } from "@/api/auth/types";

const CompletedProjectsSection_shared = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();

  const targetUser = user ?? currentUser;
  const isOwn = targetUser.id === currentUser.id;

  return (
    <div className="space-y-5">
      <UserProjects user={targetUser}  />
      <UserPersonalProjects user={targetUser} isOwn={isOwn} />
    </div>
  );
};

export default CompletedProjectsSection_shared;
