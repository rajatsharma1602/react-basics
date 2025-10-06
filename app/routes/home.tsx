import type { Route } from "./+types/home";
import { Outlet } from "react-router";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "My App home page" },
    { name: "description", content: "Home!" },
  ];
}

export default function Home() {
  return <div className="p-8">
    <h1 className="text-center"> Home Page</h1>
    <Outlet />
  </div>
    ;
}
