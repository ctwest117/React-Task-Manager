import { createContext } from "react";

export const Tasks = createContext(null);

export function TasksContext({ value, children }) {
  return <Tasks.Provider value={value}>{children}</Tasks.Provider>;
}
