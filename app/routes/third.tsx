import { Form, useFetcher, useLocation, useRevalidator, useRouteLoaderData } from "react-router";
import type { Route } from "../+types/root";
import { use, useEffect, useState } from "react";
import * as fakeDb from "../FakeDB/fake.DB";

export async function action({ request, params }: Route.ActionArgs) {
  let formData = await request.formData();
  let body = {
    body: formData.get("body") as string,
  }

  const res = await fakeDb.updatePost(parseInt(params.id!), body);
  
  return res
}

export default function Third({ params, actionData }: Route.ComponentProps) {
  const routeData = useRouteLoaderData('routes/second');
  console.log('routeData', routeData.postData._data);
  const location = useLocation();
  const fetcher = useFetcher()
  const revalidator = useRevalidator();
  const [body, setBody] = useState(location?.state?.body || "");

  useEffect(() => {
    if (location.state && location?.state?.body) {
      setBody(location.state.body);
    }
  }, [location.state]);

  useEffect(() => {
    if(fetcher.data) {
      revalidator.revalidate()
    }
  }, [fetcher.data])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Edit Post #{params.id}</h2>
        <p className="text-gray-600">Update the content of this post</p>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Status:</span>
          <span className={`text-sm font-medium ${
            fetcher.state === 'idle' ? 'text-gray-700' : 'text-gray-600'
          }`}>
            {fetcher.state === 'idle' ? 'Ready' : fetcher.state}
          </span>
        </div>
        
        {fetcher?.data?.body && (
          <div className="bg-gray-100 border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-800">
              <strong>Updated:</strong> {JSON.stringify(fetcher?.data?.body)}
            </p>
          </div>
        )}
        
        <fetcher.Form method="put" className="space-y-4">
          <div>
            <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-2">
              Post Content
            </label>
            <textarea
              id="body"
              name="body"
              value={body}
              className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-gray-400 resize-none text-black"
              onChange={(e) => setBody(e.target.value)}
              placeholder="Enter post content..."
            />
          </div>
          
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-gray-700 text-white px-6 py-2 rounded-lg hover:bg-gray-800 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors font-medium"
            >
              {fetcher.state === 'submitting' ? 'Updating...' : 'Update Post'}
            </button>
          </div>
        </fetcher.Form>
      </div>
    </div>
  );
}
