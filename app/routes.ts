import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
    route("home", "routes/home.tsx",
        [
            index("components/dashboard/dashboard.tsx"),
            route("welcome", "components/welcome/welcome.tsx")
        ]
    ),
    // layout("routes/marketing.tsx", [
    //     route("marketing-home", "components/marketing/marketing-home.tsx"),
    //     route("marketing-contact", "components/marketing/marketing-contact.tsx"),
    // ])
    ...prefix("marketing", [
        index("components/marketing/marketing-home.tsx"),
        route("contact", "components/marketing/marketing-contact.tsx"),
    ]),
    route("user/:name", "routes/user.tsx")
] satisfies RouteConfig;
