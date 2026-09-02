import React, { useState } from "react";
import { SelectInput } from "../ui/SelectInput";
import TaskCard from "./TaskCard";
import { areas, tasksStatuses } from "./consts";

import { PrimaryButton } from "../ui/PrimaryButton";
import { CreateTaskModal } from "../modals/CreateTaskModal";
import { Task } from "@/types/project";

import { useModal } from "@/contexts/ModalContext";


export const Taskboard = ({ tasks = [] }: { tasks: Task[] }) => {
  
  const handleCreateTask = (taskData: Task) => {
    console.log("Новая задача:", taskData);
    // Здесь будет API вызов для создания задачи
    alert(`Задача "${taskData.title}" создана!`);
  };

  const [boardData, setBoardData] = useState<{
    boadArea: string;
  }>({
    boadArea: "frontend",
  });

  const { openModal } = useModal();

  
  const handleOpen = ()=>{
    openModal("createTask",{});
  }
  return (
    <>
      <div className="flex flex-col  border   max-h-screen  card-primary p-0 rounded-xl overflow-hidden shadow-sm">
        <div className="flex justify-between px-5 py-4 max-sm:flex-col gap-3   ">
          <div className="flex  justify-center max-sm:justify-between gap-1">
            <SelectInput
              fieldName="boadArea"
              data={areas}
              value={boardData}
              onChange={(newValue) => {
                setBoardData((prev) => ({ ...prev, ...newValue }));
              }}
            />
          </div>

          <PrimaryButton
            variant="primary"
            className="w-full"
            onClick={handleOpen}
          >
            <>
              <p>Создать задачу</p>
            </>
          </PrimaryButton>
        </div>

        <div className="grid grid-cols-[1fr_1fr_1fr] max-[1440px]:grid-cols-[1fr_1fr]  max-[1024px]:grid-cols-[1fr] gap-4 p-5 max-sm:p-2  max-sm:gap-2 w-full overflow-y-scroll">
          {tasks.map((task) => {
            if (task.area.toLowerCase() == boardData.boadArea) {
              return <TaskCard key={task.id} task={task} />;
            }
          })}
        </div>
      </div>
    </>
  );
};
