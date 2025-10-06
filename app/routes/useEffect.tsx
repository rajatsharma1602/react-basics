import UseEffect from "~/components/useEffect/useEffect";
import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Use Effect hook page" },
        { name: "description", content: "Page to display use effect demos" },
    ];
}

export default function Home() {
    return <UseEffect />;
}
