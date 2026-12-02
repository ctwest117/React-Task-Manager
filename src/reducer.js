export const taskReducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "add_task":
      return state.some((t) => t.id === payload.id)
        ? state
        : [...state, payload];
    case "remove_task":
      return state.filter((task) => task.id !== payload);
    case "edit_task":
      return state.map((task) => (task.id === payload.id ? payload : task));
    default:
      return state;
  }
};
