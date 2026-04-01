import { useState } from "react";
import "./App.css";
import { TaskCard } from "./components/TaskCard";
import { statuses, dummyTasks, type Task, type Status } from "./utils/task";

function App() {
  const [tasks, setTasks] = useState<Task[]>(dummyTasks);

  const boards = statuses.map((status) => {
    const boardTasks = tasks.filter((task) => task.status === status);
    return {
      status,
      tasks: boardTasks,
    };
  });

  const updateTask = (task: Task) => {
    const updatedTasks = tasks.map((t) => {
      return t.id === task.id ? task : t;
    });

    setTasks(updatedTasks);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, status: Status) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("id");
    const task = tasks.find((task) => task.id === id);
    if (task) {
      updateTask({ ...task, status });
    }
  };

  const handleDragEnter = (status: Status) => {
    console.log(status);
  };

  return (
    <>
      <div className="flex">
        {boards.map((board) => (
          <div
            className="border m-2 rounded-md p-2 w-96"
            onDrop={(e) => handleDrop(e, board.status)}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={() => handleDragEnter(board.status)}
          >
            <h1 className="text-3xl capitalize">{board.status}</h1>
            {board.tasks.map((card) => (
              <TaskCard task={card} updateTask={updateTask} />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
