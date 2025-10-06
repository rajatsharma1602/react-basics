import type { Route } from "./+types/marketing-home";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "My Marketing home page" },
        { name: "description", content: "Marketing!" },
    ];
}

export default function MarketingHome() {
    return <div className="p-8">
        <h1 className="text-center">Marketing Home Page</h1>

    </div>
        ;
}
