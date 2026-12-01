import { changeTitle } from "../effects/changeTitle";

export function ManagerPage() {
  changeTitle("TaskManager");
  return <div>Manager</div>;
}
