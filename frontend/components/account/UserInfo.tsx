import { formatDate } from "@/helpers/helpers";
import { User } from "@/types/user";
import { Briefcase, Calendar, Clock, MapPin } from "lucide-react";

const UserInfo = ({ user }: { user: User }) => {
  return (
    <div className="card-primary p-5">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2 text-sm">
        <Clock className="w-4 h-4 text-blue-400" />
        Информация
      </h3>
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
          <span className="text-gray-300 truncate">{user.location}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Briefcase className="w-4 h-4 text-gray-500 flex-shrink-0" />
          <span className="text-gray-300">Опыт: {user.experience}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
          <span className="text-gray-300 text-sm">
            На платформе: {formatDate(user.joinedAt)}
          </span>
        </div>
          <div className="flex items-center gap-3 text-sm">
          <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
          <span className="text-gray-300 text-sm">
            Проектов закончено: {user.completedProjectsCount??"Не укаазно"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;
