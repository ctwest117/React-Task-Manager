import { useEffect } from "react";
export const save = (key, state) => {
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [state]);
};
