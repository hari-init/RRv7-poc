import { jsx, jsxs } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withHydrateFallbackProps, UNSAFE_withComponentProps, useLocation, Link, Outlet, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse, Meta, Links, ScrollRestoration, Scripts, Await, useLoaderData, href, useRouteLoaderData, useFetcher, useRevalidator } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { Suspense, useState, useEffect } from "react";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough();
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
          pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
    setTimeout(abort, streamTimeout + 1e3);
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
const links = () => [{
  rel: "preconnect",
  href: "https://fonts.googleapis.com"
}, {
  rel: "preconnect",
  href: "https://fonts.gstatic.com",
  crossOrigin: "anonymous"
}, {
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
}];
function Layout({
  children
}) {
  return /* @__PURE__ */ jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {})]
    }), /* @__PURE__ */ jsxs("body", {
      children: [children, /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {})]
    })]
  });
}
const HydrateFallback = UNSAFE_withHydrateFallbackProps(function HydrateFallback2() {
  return /* @__PURE__ */ jsx("div", {
    children: "Loading..."
  });
});
const root = UNSAFE_withComponentProps(function App() {
  const location = useLocation();
  const navigation = [{
    name: "Home",
    href: "/",
    current: location.pathname === "/"
  }, {
    name: "First",
    href: "/first",
    current: location.pathname === "/first"
  }, {
    name: "Second",
    href: "/second",
    current: location.pathname.startsWith("/second")
  }];
  return /* @__PURE__ */ jsxs("div", {
    className: "min-h-screen bg-gray-50",
    children: [/* @__PURE__ */ jsx("div", {
      className: "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg border-r border-gray-200",
      children: /* @__PURE__ */ jsxs("div", {
        className: "flex h-full flex-col",
        children: [/* @__PURE__ */ jsx("div", {
          className: "flex h-16 items-center justify-center border-b border-gray-200",
          children: /* @__PURE__ */ jsx("h1", {
            className: "text-xl font-semibold text-gray-900",
            children: "React Router App"
          })
        }), /* @__PURE__ */ jsx("nav", {
          className: "flex-1 px-4 py-6",
          children: /* @__PURE__ */ jsx("ul", {
            className: "space-y-2",
            children: navigation.map((item) => /* @__PURE__ */ jsx("li", {
              children: /* @__PURE__ */ jsx(Link, {
                to: item.href,
                className: `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${item.current ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`,
                children: item.name
              })
            }, item.name))
          })
        })]
      })
    }), /* @__PURE__ */ jsx("div", {
      className: "pl-64",
      children: /* @__PURE__ */ jsx("main", {
        className: "py-8",
        children: /* @__PURE__ */ jsx("div", {
          className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          children: /* @__PURE__ */ jsx(Outlet, {})
        })
      })
    })]
  });
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2({
  error
}) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  }
  return /* @__PURE__ */ jsxs("main", {
    className: "pt-16 p-4 container mx-auto",
    children: [/* @__PURE__ */ jsx("h1", {
      children: message
    }), /* @__PURE__ */ jsx("p", {
      children: details
    }), stack]
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  HydrateFallback,
  Layout,
  default: root,
  links
}, Symbol.toStringTag, { value: "Module" }));
function meta({}) {
  return [{
    title: "Home - React Router App"
  }, {
    name: "description",
    content: "Welcome to React Router!"
  }];
}
const home = UNSAFE_withComponentProps(function Home() {
  return /* @__PURE__ */ jsxs("div", {
    className: "space-y-6",
    children: [/* @__PURE__ */ jsxs("div", {
      children: [/* @__PURE__ */ jsx("h1", {
        className: "text-3xl font-bold text-gray-900",
        children: "Welcome Home"
      }), /* @__PURE__ */ jsx("p", {
        className: "mt-2 text-gray-600",
        children: "This is the main dashboard of your application."
      })]
    }), /* @__PURE__ */ jsxs("div", {
      className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
      children: [/* @__PURE__ */ jsxs("div", {
        className: "bg-white rounded-lg border border-gray-200 p-6 shadow-sm",
        children: [/* @__PURE__ */ jsx("h3", {
          className: "text-lg font-semibold text-gray-900 mb-2",
          children: "First Page"
        }), /* @__PURE__ */ jsx("p", {
          className: "text-gray-600 text-sm mb-4",
          children: "View character data from Rick and Morty API"
        }), /* @__PURE__ */ jsx("a", {
          href: "/first",
          className: "inline-flex items-center text-gray-700 hover:text-gray-900 text-sm font-medium",
          children: "Visit First Page →"
        })]
      }), /* @__PURE__ */ jsxs("div", {
        className: "bg-white rounded-lg border border-gray-200 p-6 shadow-sm",
        children: [/* @__PURE__ */ jsx("h3", {
          className: "text-lg font-semibold text-gray-900 mb-2",
          children: "Second Page"
        }), /* @__PURE__ */ jsx("p", {
          className: "text-gray-600 text-sm mb-4",
          children: "Browse posts and manage content"
        }), /* @__PURE__ */ jsx("a", {
          href: "/second",
          className: "inline-flex items-center text-gray-700 hover:text-gray-900 text-sm font-medium",
          children: "Visit Second Page →"
        })]
      }), /* @__PURE__ */ jsxs("div", {
        className: "bg-white rounded-lg border border-gray-200 p-6 shadow-sm",
        children: [/* @__PURE__ */ jsx("h3", {
          className: "text-lg font-semibold text-gray-900 mb-2",
          children: "Features"
        }), /* @__PURE__ */ jsx("p", {
          className: "text-gray-600 text-sm mb-4",
          children: "Modern React Router with sidebar navigation"
        }), /* @__PURE__ */ jsx("span", {
          className: "inline-flex items-center text-gray-500 text-sm",
          children: "Built with React Router v7"
        })]
      })]
    })]
  });
});
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: home,
  meta
}, Symbol.toStringTag, { value: "Module" }));
async function loader$1() {
  let url = "https://rickandmortyapi.com/api/character/";
  for (let index = 1; index < 600; index++) {
    url += `,${index}`;
  }
  const pendingData = fetch(url).then((response) => response.json());
  return {
    pendingData
  };
}
const first = UNSAFE_withComponentProps(function First({
  loaderData,
  actionData,
  params,
  matches
}) {
  let {
    pendingData
  } = loaderData;
  return /* @__PURE__ */ jsxs("div", {
    className: "space-y-6",
    children: [/* @__PURE__ */ jsxs("div", {
      children: [/* @__PURE__ */ jsx("h1", {
        className: "text-3xl font-bold text-gray-900",
        children: "Rick and Morty Characters"
      }), /* @__PURE__ */ jsx("p", {
        className: "mt-2 text-gray-600",
        children: "Explore characters from the Rick and Morty universe"
      })]
    }), /* @__PURE__ */ jsx("div", {
      className: "bg-white rounded-lg border border-gray-200 p-6 shadow-sm",
      children: /* @__PURE__ */ jsx(Suspense, {
        fallback: /* @__PURE__ */ jsxs("div", {
          className: "flex items-center justify-center py-12",
          children: [/* @__PURE__ */ jsx("div", {
            className: "animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"
          }), /* @__PURE__ */ jsx("span", {
            className: "ml-3 text-gray-600",
            children: "Loading characters..."
          })]
        }),
        children: /* @__PURE__ */ jsx(Await, {
          resolve: pendingData,
          children: (value) => /* @__PURE__ */ jsx("div", {
            className: "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
            children: value.map((item) => /* @__PURE__ */ jsxs("div", {
              className: "group",
              children: [/* @__PURE__ */ jsx("div", {
                className: "aspect-square overflow-hidden rounded-lg bg-gray-100",
                children: /* @__PURE__ */ jsx("img", {
                  src: item.image,
                  alt: item.name,
                  className: "h-full w-full object-cover transition-transform group-hover:scale-105",
                  loading: "lazy"
                })
              }), /* @__PURE__ */ jsxs("div", {
                className: "mt-2",
                children: [/* @__PURE__ */ jsx("h3", {
                  className: "text-sm font-medium text-gray-900 truncate",
                  children: item.name
                }), /* @__PURE__ */ jsx("p", {
                  className: "text-xs text-gray-500",
                  children: item.species
                })]
              })]
            }, item.id))
          })
        })
      })
    })]
  });
});
const route2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: first,
  loader: loader$1
}, Symbol.toStringTag, { value: "Module" }));
let posts = [
  { id: 1, title: "Initial Post 1", body: "This is the body of initial post 1.", userId: 1 },
  { id: 2, title: "Initial Post 2", body: "This is the body of initial post 2.", userId: 1 },
  { id: 3, title: "Initial Post 3", body: "This is the body of initial post 3.", userId: 2 }
];
const simulateNetworkLatency = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));
async function getAllPosts() {
  await simulateNetworkLatency();
  console.log("Fake DB: Fetched all posts.");
  return [...posts];
}
async function updatePost(id, updatedFields) {
  await simulateNetworkLatency();
  console.log("garg", id, updatedFields);
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) {
    console.log(`Fake DB: Post with ID ${id} not found for update.`);
    return void 0;
  }
  const updatedPost = { ...posts[index], ...updatedFields };
  posts[index] = updatedPost;
  console.log(`Fake DB: Updated post with ID ${id}:`, updatedPost);
  return { ...updatedPost };
}
async function loader({
  params
}) {
  console.log("second loader");
  const postData = getAllPosts();
  return {
    postData
  };
}
function shouldRevalidate(arg) {
  return false;
}
const second = UNSAFE_withComponentProps(function Second({
  loaderData,
  actionData,
  params,
  matches
}) {
  let posts2 = useLoaderData();
  return /* @__PURE__ */ jsxs("div", {
    className: "space-y-6",
    children: [/* @__PURE__ */ jsxs("div", {
      children: [/* @__PURE__ */ jsx("h1", {
        className: "text-3xl font-bold text-gray-900",
        children: "Posts Management"
      }), /* @__PURE__ */ jsx("p", {
        className: "mt-2 text-gray-600",
        children: "Browse and edit posts from the database"
      })]
    }), /* @__PURE__ */ jsxs("div", {
      className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
      children: [/* @__PURE__ */ jsx("div", {
        className: "lg:col-span-1",
        children: /* @__PURE__ */ jsxs("div", {
          className: "bg-white rounded-lg border border-gray-200 p-6 shadow-sm",
          children: [/* @__PURE__ */ jsx("h2", {
            className: "text-lg font-semibold text-gray-900 mb-4",
            children: "Posts List"
          }), /* @__PURE__ */ jsx(Suspense, {
            fallback: /* @__PURE__ */ jsxs("div", {
              className: "flex items-center justify-center py-8",
              children: [/* @__PURE__ */ jsx("div", {
                className: "animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600"
              }), /* @__PURE__ */ jsx("span", {
                className: "ml-2 text-gray-600",
                children: "Loading posts..."
              })]
            }),
            children: /* @__PURE__ */ jsx(Await, {
              resolve: posts2.postData,
              children: (value) => /* @__PURE__ */ jsx("div", {
                className: "space-y-3",
                children: value.map((post) => /* @__PURE__ */ jsxs("div", {
                  className: "border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors",
                  children: [/* @__PURE__ */ jsx("h3", {
                    className: "font-medium text-gray-900 mb-2 line-clamp-2",
                    children: post.title
                  }), /* @__PURE__ */ jsx("p", {
                    className: "text-sm text-gray-600 mb-3 line-clamp-3",
                    children: post.body
                  }), /* @__PURE__ */ jsx(Link, {
                    to: href("/second/:id", {
                      id: post.id
                    }),
                    state: post,
                    className: "inline-flex items-center text-sm text-gray-700 hover:text-gray-900 font-medium",
                    children: "View Details →"
                  })]
                }, post.id))
              })
            })
          })]
        })
      }), /* @__PURE__ */ jsx("div", {
        className: "lg:col-span-2",
        children: /* @__PURE__ */ jsx("div", {
          className: "bg-white rounded-lg border border-gray-200 p-6 shadow-sm",
          children: /* @__PURE__ */ jsx(Outlet, {})
        })
      })]
    })]
  });
});
const route3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: second,
  loader,
  shouldRevalidate
}, Symbol.toStringTag, { value: "Module" }));
async function action({
  request,
  params
}) {
  let formData = await request.formData();
  let body = {
    body: formData.get("body")
  };
  const res = await updatePost(parseInt(params.id), body);
  return res;
}
const third = UNSAFE_withComponentProps(function Third({
  params,
  actionData
}) {
  var _a, _b, _c;
  const routeData = useRouteLoaderData("routes/second");
  console.log("routeData", routeData.postData._data);
  const location = useLocation();
  const fetcher = useFetcher();
  const revalidator = useRevalidator();
  const [body, setBody] = useState(((_a = location == null ? void 0 : location.state) == null ? void 0 : _a.body) || "");
  useEffect(() => {
    var _a2;
    if (location.state && ((_a2 = location == null ? void 0 : location.state) == null ? void 0 : _a2.body)) {
      setBody(location.state.body);
    }
  }, [location.state]);
  useEffect(() => {
    if (fetcher.data) {
      revalidator.revalidate();
    }
  }, [fetcher.data]);
  return /* @__PURE__ */ jsxs("div", {
    className: "space-y-6",
    children: [/* @__PURE__ */ jsxs("div", {
      children: [/* @__PURE__ */ jsxs("h2", {
        className: "text-2xl font-bold text-gray-900",
        children: ["Edit Post #", params.id]
      }), /* @__PURE__ */ jsx("p", {
        className: "text-gray-600",
        children: "Update the content of this post"
      })]
    }), /* @__PURE__ */ jsxs("div", {
      className: "space-y-4",
      children: [/* @__PURE__ */ jsxs("div", {
        className: "flex items-center space-x-2",
        children: [/* @__PURE__ */ jsx("span", {
          className: "text-sm text-gray-500",
          children: "Status:"
        }), /* @__PURE__ */ jsx("span", {
          className: `text-sm font-medium ${fetcher.state === "idle" ? "text-gray-700" : "text-gray-600"}`,
          children: fetcher.state === "idle" ? "Ready" : fetcher.state
        })]
      }), ((_b = fetcher == null ? void 0 : fetcher.data) == null ? void 0 : _b.body) && /* @__PURE__ */ jsx("div", {
        className: "bg-gray-100 border border-gray-200 rounded-lg p-4",
        children: /* @__PURE__ */ jsxs("p", {
          className: "text-sm text-gray-800",
          children: [/* @__PURE__ */ jsx("strong", {
            children: "Updated:"
          }), " ", JSON.stringify((_c = fetcher == null ? void 0 : fetcher.data) == null ? void 0 : _c.body)]
        })
      }), /* @__PURE__ */ jsxs(fetcher.Form, {
        method: "put",
        className: "space-y-4",
        children: [/* @__PURE__ */ jsxs("div", {
          children: [/* @__PURE__ */ jsx("label", {
            htmlFor: "body",
            className: "block text-sm font-medium text-gray-700 mb-2",
            children: "Post Content"
          }), /* @__PURE__ */ jsx("textarea", {
            id: "body",
            name: "body",
            value: body,
            className: "w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400 focus:border-gray-400 resize-none",
            onChange: (e) => setBody(e.target.value),
            placeholder: "Enter post content..."
          })]
        }), /* @__PURE__ */ jsx("div", {
          className: "flex justify-end",
          children: /* @__PURE__ */ jsx("button", {
            type: "submit",
            className: "bg-gray-700 text-white px-6 py-2 rounded-lg hover:bg-gray-800 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors font-medium",
            children: fetcher.state === "submitting" ? "Updating..." : "Update Post"
          })
        })]
      })]
    })]
  });
});
const route4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  action,
  default: third
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-DIF1YAAl.js", "imports": ["/assets/chunk-NL6KNZEE-D6oHI1CI.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": true, "module": "/assets/root-I9VNCYTb.js", "imports": ["/assets/chunk-NL6KNZEE-D6oHI1CI.js"], "css": ["/assets/root-B7bk9H-3.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/home": { "id": "routes/home", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/home-C44j8Xzu.js", "imports": ["/assets/chunk-NL6KNZEE-D6oHI1CI.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/first": { "id": "routes/first", "parentId": "root", "path": "first", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/first-BDVQw2iy.js", "imports": ["/assets/chunk-NL6KNZEE-D6oHI1CI.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/second": { "id": "routes/second", "parentId": "root", "path": "second", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": true, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/second-CHnulonV.js", "imports": ["/assets/chunk-NL6KNZEE-D6oHI1CI.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/third": { "id": "routes/third", "parentId": "routes/second", "path": ":id", "index": void 0, "caseSensitive": void 0, "hasAction": true, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/third-Blwwrpqs.js", "imports": ["/assets/chunk-NL6KNZEE-D6oHI1CI.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-18a11aa7.js", "version": "18a11aa7", "sri": void 0 };
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "unstable_middleware": false, "unstable_optimizeDeps": false, "unstable_splitRouteModules": false, "unstable_subResourceIntegrity": false, "unstable_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = [];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/home": {
    id: "routes/home",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  },
  "routes/first": {
    id: "routes/first",
    parentId: "root",
    path: "first",
    index: void 0,
    caseSensitive: void 0,
    module: route2
  },
  "routes/second": {
    id: "routes/second",
    parentId: "root",
    path: "second",
    index: void 0,
    caseSensitive: void 0,
    module: route3
  },
  "routes/third": {
    id: "routes/third",
    parentId: "routes/second",
    path: ":id",
    index: void 0,
    caseSensitive: void 0,
    module: route4
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
