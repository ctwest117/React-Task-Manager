import { createContext } from "react";

const Dark = createContext(null);

export function DarkContext({ value, children }) {
  return <Dark.Provider value={value}>{children}</Dark.Provider>;
}
