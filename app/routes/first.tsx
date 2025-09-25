import { Suspense } from "react";
import type { Route } from "./+types/first";
import { Await } from "react-router";

export async function loader() {
  let url = "https://rickandmortyapi.com/api/character/";
  for (let index = 1; index < 600; index++) {
    url += `,${index}`;
  }

  const pendingData = fetch(url).then((response) => response.json());
  return { pendingData };
}

export default function First({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps) {
  let { pendingData } = loaderData;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Rick and Morty Characters</h1>
        <p className="mt-2 text-gray-600">Shows how streaming works in React Router</p>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <Suspense fallback={
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
            <span className="ml-3 text-gray-600">Loading characters...</span>
          </div>
        }>
          <Await resolve={pendingData}>
            {(value) => (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {value.map((item: any) => (
                  <div key={item.id} className="group">
                    <div className="aspect-square overflow-hidden rounded-lg bg-gray-100">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="mt-2">
                      <h3 className="text-sm font-medium text-gray-900 truncate">{item.name}</h3>
                      <p className="text-xs text-gray-500">{item.species}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Await>
        </Suspense>
      </div>
    </div>
  );
}
