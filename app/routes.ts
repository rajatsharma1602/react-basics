import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { pbkdf2 } from "crypto";

export default [
    index("routes/home.tsx"),
    route("login", "routes/login.tsx"),
    route("use-state", "routes/state.tsx"),
    route("use-effect", "routes/useEffect.tsx")
] satisfies RouteConfig;
