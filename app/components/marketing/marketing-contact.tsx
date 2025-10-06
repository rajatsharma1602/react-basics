import type { Route } from "./+types/marketing-contact";

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "My Marketing Contact page" },
        { name: "description", content: "Marketing!" },
    ];
}

export default function MarketingHome() {
    return <div className="p-8">
        <h1 className="text-center">Marketing Contact Page</h1>

    </div>
        ;
}
