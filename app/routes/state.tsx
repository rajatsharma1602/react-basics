import type { Route } from "./+types/home";
import { State } from "~/components/state/state";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "use state examples" },
        { name: "description", content: "useState hook demo!" },
    ];
}

export default function Home() {
    return <State />;
}
