import { useState } from "react";
import type { Task } from "../utils/task";

const TaskCard = ({
  task,
  updateTask,
}: {
  task: Task;
  updateTask: (task: Task) => void;
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("id", task.id);
      }}
      className="border-2 bg-gray-100 border-gray-300 rounded-lg p-2 my-2"
    >
      <div className="text-2xl">
        {isEditingTitle ? (
          <input
            value={task.title}
            onBlur={() => {
              setIsEditingTitle(false);
            }}
            onChange={(e) => {
              updateTask({ ...task, title: e.target.value });
            }}
          />
        ) : (
          <div onClick={() => setIsEditingTitle(true)}>{task.title}</div>
        )}
      </div>
      <div className="text-sm">{task.description}</div>
    </div>
  );
};

export { TaskCard };
