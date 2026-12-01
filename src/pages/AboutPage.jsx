import { changeTitle } from "../effects/changeTitle";
export function AboutPage() {
  changeTitle("About");
  return <div>About</div>;
}
