import { Task } from "@/api/taskboard/types";

interface TaskTechnologiesProps {
  task: Task;
}

export const TaskTechnologies = ({ task }: TaskTechnologiesProps) => {
  if (task.technologies.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {task.technologies.slice(0, 4).map((tech) => (
        <span
          key={tech}
          className="
            text-[10px] px-2 py-0.5 rounded-md
            bg-blue-500/10 border border-blue-500/20
            text-blue-300
          "
        >
          {tech}
        </span>
      ))}
      {task.technologies.length > 4 && (
        <span className="text-[10px] text-gray-500 self-center">
          +{task.technologies.length - 4}
        </span>
      )}
    </div>
  );
};