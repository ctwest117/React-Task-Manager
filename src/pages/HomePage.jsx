import { changeTitle } from "../effects/changeTitle";

export function HomePage() {
  changeTitle("Home");
  return <div>Home</div>;
}
