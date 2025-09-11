import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/state.tsx"),
    route("login", "routes/login.tsx"),
    route("home", "routes/home.tsx")
] satisfies RouteConfig;
