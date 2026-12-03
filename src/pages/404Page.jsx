import { usePageTitle } from "../hooks/usePageTitle";
export function Page404() {
  usePageTitle("Not Found");
  return <div>404</div>;
}
