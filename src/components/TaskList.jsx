import React from "react";
import { TaskCard } from "./TaskCard";

export function TaskList({ tasks }) {
  return (
    <ul className=" grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-10 p-3 font-caveat font-bold overflow-y-scroll">
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} />
      ))}
    </ul>
  );
}
