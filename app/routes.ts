import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/first.tsx"),
    route("Posts", "routes/second.tsx", [
        route(":id", "routes/third.tsx")
    ]),
    route("Features", "routes/features.tsx"),
] satisfies RouteConfig;
