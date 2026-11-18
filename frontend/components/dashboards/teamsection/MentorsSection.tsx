import { ProjectParticipant } from "@/api/project/types";
import MentorCard from "./MentorCard";


function MentorsSection({ mentors }: { mentors: ProjectParticipant[] }) {
  return (
    <div>
      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
        Менторы ({mentors.length})
      </h4>
      <div className="space-y-2">
        {mentors.map((member) => (
          <MentorCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

export default MentorsSection;