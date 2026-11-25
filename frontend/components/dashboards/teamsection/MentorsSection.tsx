import { ProjectParticipant } from "@/api/project/types";
import TeamMemberCard from "./TeamMemberCard";

function MentorsSection({
  mentors,
  canMessage,
}: {
  mentors: ProjectParticipant[];
  canMessage?: boolean;
}) {
  return (
    <div>
      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Менторы ({mentors.length})
      </h4>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {mentors.map((member) => (
          <TeamMemberCard
            key={member.id}
            member={member}
            canMessage={canMessage}
          />
        ))}
      </div>
    </div>
  );
}

export default MentorsSection;