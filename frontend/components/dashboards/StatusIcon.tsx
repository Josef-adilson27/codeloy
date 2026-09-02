import { FaCheckCircle } from "react-icons/fa";
import { FiActivity, FiClock, FiGitPullRequest } from "react-icons/fi";


function StatusIcon({
  status,
}: {
  status: "todo" | "in_progress" | "review" | "done";
}) {
  const config = {
    todo: { icon: <FiClock className="w-4 h-4" />, color: "text-gray-500" },
    in_progress: {
      icon: <FiActivity className="w-4 h-4" />,
      color: "text-blue-500",
    },
    review: {
      icon: <FiGitPullRequest className="w-4 h-4" />,
      color: "text-yellow-500",
    },
    done: {
      icon: <FaCheckCircle className="w-4 h-4" />,
      color: "text-green-500",
    },
  };

  const { icon, color } = config[status];

  return <div className={color}>{icon}</div>;
}
export default StatusIcon;
