import { createContext } from "react";

export const Dark = createContext(null);

export function DarkContext({ value, children }) {
  return <Dark.Provider value={value}>{children}</Dark.Provider>;
}
