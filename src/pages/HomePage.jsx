import { usePageTitle } from "../hooks/usePageTitle";

export function HomePage() {
  usePageTitle("Home");
  return <div>Home</div>;
}
