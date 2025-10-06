import type { Route } from "./+types/user";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
    const api = new Promise((resolve, reject) =>
        setTimeout(() => {
            resolve({ id: 1, name: params.name })
        }, 2000));

    const apiRes = await api;
    console.log("apiRes", apiRes);
    return apiRes;
}

export function HydrateFallback() {
    return <div className="p-8">Loading...</div>
}

export default function User({ loaderData }: Route.ComponentProps & { loaderData: { id: number; name: string } }) {
    const { id, name } = loaderData;
    return <div className="p-8">
        User
        <br />
        {id} <br />
        {name}
    </div>
}