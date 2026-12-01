import { Routes, Route } from "react-router";
import { HomePage } from "../pages/HomePage";
import { AboutPage } from "../pages/AboutPage";
import { Page404 } from "../pages/404Page";
import { ManagerPage } from "../pages/ManagerPage";
import { TaskPage } from "../pages/TaskPage";
import App from "../App";

export function Router() {
  return (
    <Routes>
      <Route element={<App />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="tasks">
          <Route index element={<ManagerPage />} />
          <Route path=":taskId" element={<TaskPage />} />
        </Route>
        <Route path="*" element={<Page404 />} />
      </Route>
    </Routes>
  );
}
