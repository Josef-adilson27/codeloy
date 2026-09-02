import { UserRole } from "@/types/user"; 
import { FaCode } from "react-icons/fa6";
import { FiEye, FiUser, FiUsers } from "react-icons/fi";


export function RoleBadge({ role }: {role:UserRole}) {
  const config = {
    DEVELOPER: { label: "Разработчик", icon: <FaCode className="w-3 h-3" />, className: "bg-purple-600/20 text-purple-400" },
    TEAMLEAD: { label: "Тимлид", icon: <FiUsers className="w-3 h-3" />, className: "bg-blue-600/20 text-blue-400" },
    MENTOR: { label: "Ментор", icon: <FiEye className="w-3 h-3" />, className: "bg-rose-500/20 text-rose-400" },
    ADMIN: { label: "Ментор", icon: <FiEye className="w-3 h-3" />, className: "bg-rose-500/20 text-rose-400" },
  };
  const { label, icon, className } = config[role];
  return (
    <div className={`flex items-center gap-1 px-2 py-0.5 text-xs rounded-full ${className}`}>
      {icon}<span>{label}</span>
    </div>
  );
}


export default RoleBadge;