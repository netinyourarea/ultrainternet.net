import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { SiteLayout } from "@/components/site-layout";

function NotFoundComponent() {
  return (
    <section className="site-container dch-notfound">
      <p className="eyebrow">Error 404</p>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="dch-btn dch-btn-primary">Go home</Link>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <section className="site-container dch-notfound">
      <h1>This page didn't load</h1>
      <p>Something went wrong. Try again or head back home.</p>
      <button
        className="dch-btn dch-btn-primary"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </button>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { title: "Ultra Internet | Broadband & Cable TV" },
      { name: "description", content: "Fibre-fast broadband and digital cable TV from Ultra Internet." },
      { property: "og:site_name", content: "Ultra Internet" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      <SiteLayout>
        <Outlet />
      </SiteLayout>
    </QueryClientProvider>
  );
}
