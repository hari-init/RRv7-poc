import { Await, href, Link, Outlet, useLoaderData } from "react-router";
import type { ShouldRevalidateFunctionArgs } from "react-router";
import type { Route } from "./+types/second";
import * as fakeDb from "../FakeDB/fake.DB";
import { Suspense } from "react";

export async function loader({ params }: Route.LoaderArgs) {
  console.log('second loader')
  const postData = fakeDb.getAllPosts()

  return { postData };
}

// export function shouldRevalidate(
//   arg: ShouldRevalidateFunctionArgs
// ) {
//   return false;
// }

export default function Second({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps) {
  let posts = useLoaderData<typeof loader>();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Posts Management</h1>
        <p className="mt-2 text-gray-600">Browse and edit posts from the database</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Posts List</h2>
            <Suspense fallback={
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600"></div>
                <span className="ml-2 text-gray-600">Loading posts...</span>
              </div>
            }>
              <Await resolve={posts.postData}>
                {(value) => (
                  <div className="space-y-3">
                    {value.map((post: any) => (
                      <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-3">{post.body}</p>
                        <Link 
                          to={href("/Posts/:id", {id: post.id})} 
                          state={post}
                          className="inline-flex items-center text-sm text-gray-700 hover:text-gray-900 font-medium"
                        >
                          View Details →
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </Await>
            </Suspense>
          </div>
        </div>
        
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
