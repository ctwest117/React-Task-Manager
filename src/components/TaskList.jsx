import React from "react";
import { TaskCard } from "./TaskCard";

export function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} />
      ))}
    </ul>
  );
}
