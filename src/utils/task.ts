export type Status = "todo" | "inProgress" | "done";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: Status;
};

export const statuses: Status[] = ["todo", "inProgress", "done"];

export const dummyTasks: Task[] = [
  {
    id: "1",
    title: "Market Research 1",
    status: "todo",
    description: "More Stuff",
  },
  {
    id: "2",
    title: "Do Market Research 2",
    status: "done",
    description: "More Stuff",
  },
  {
    id: "3",
    title: "Do Market Research 3",
    status: "todo",
    description: "More Stuff",
  },
];
