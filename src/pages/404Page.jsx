import { changeTitle } from "../effects/changeTitle";
export function Page404() {
  changeTitle("Not Found");
  return <div>404</div>;
}
