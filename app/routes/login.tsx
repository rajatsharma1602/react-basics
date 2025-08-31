import type { Route } from "./+types/home";
import { Login } from "~/components/login/login";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Login page" },
        { name: "description", content: "Login page to my app" },
    ];
}

export default function Home() {
    return <Login />;
}
