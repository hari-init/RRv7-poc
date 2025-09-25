import { Link } from "react-router";
import type { Route } from "./+types/features";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Features - RRv7 POC" },
    { name: "description", content: "React Router v7 features demonstrated in this app" },
  ];
}

export default function Features() {
  const features = [
    { name: "File-based Routing", description: "Routes defined in routes.ts with nested structure", page: "All pages" },
    { name: "Index Routes", description: "Default route (/) points to Streaming page", page: "Streaming" },
    { name: "Nested Routes", description: "Posts/:id nested under Posts route", page: "Posts" },
    { name: "Dynamic Segments", description: ":id parameter handling in URLs", page: "Posts/:id" },
    { name: "Loaders", description: "Async data fetching before component renders", page: "Streaming, Posts" },
    { name: "Streaming", description: "Await component with Suspense boundaries", page: "Streaming, Posts" },
    { name: "Form Actions", description: "Server-side form processing with action()", page: "Posts/:id" },
    { name: "Fetcher Forms", description: "Optimistic updates with fetcher.Form", page: "Posts/:id" },
    { name: "Link Components", description: "Declarative navigation with active states", page: "All pages" },
    { name: "Active States", description: "Dynamic highlighting of current route", page: "Sidebar" },
    { name: "State Passing", description: "Data transfer between routes", page: "Posts → Posts/:id" },
    { name: "Layout System", description: "Outlet rendering with persistent sidebar", page: "All pages" },
    { name: "useLocation", description: "Current route and state tracking", page: "Sidebar" },
    { name: "useLoaderData", description: "Access loader data in components", page: "Streaming, Posts" },
    { name: "useFetcher", description: "Form submissions without navigation", page: "Posts/:id" },
    { name: "useRevalidator", description: "Manual cache invalidation", page: "Posts/:id" },
    { name: "Error Boundaries", description: "Route-level error catching", page: "All pages" },
    { name: "SSR", description: "Server-side rendering enabled", page: "All pages" },
    { name: "TypeScript", description: "Full type safety with Route types", page: "All pages" },
    { name: "Code Splitting", description: "Automatic route-based splitting", page: "All pages" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">React Router v7 Features</h1>
        <p className="mt-2 text-gray-600">Features implemented in this POC application</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
              <div className="flex-1">
                <span className="font-medium text-gray-900">{feature.name}</span>
                <span className="text-gray-600 ml-2">- {feature.description}</span>
              </div>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{feature.page}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Developer Opinion</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-medium text-gray-900">Dev Experience</h3>
            <p className="text-sm text-gray-600">Vite + RRv7 felt super snappy; instant HMR made iteration fast.</p>
          </div>
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-medium text-gray-900">Learning Curve</h3>
            <p className="text-sm text-gray-600">Slightly above average vs Next.js, but loaders/actions are straightforward and predictable.</p>
          </div>
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-medium text-gray-900">Rendering</h3>
            <p className="text-sm text-gray-600">SSR and streaming are controllable per route (via loaders + defer()), not "black-box."</p>
          </div>
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-medium text-gray-900">Flexibility vs Next.js</h3>
            <p className="text-sm text-gray-600">More freedom in app structure and data flow; fewer conventions.</p>
          </div>
          <div className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-medium text-gray-900">Production Setup</h3>
            <p className="text-sm text-gray-600">Requires more explicit config (SSR wiring, headers, logging, adapters) to be production-ready compared to Next.js.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
