import type { Route } from "./+types/home";
import { Welcome } from "../components/welcome/welcome";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "My App home page" },
    { name: "description", content: "Home!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
