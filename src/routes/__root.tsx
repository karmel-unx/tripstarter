import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { Header, Footer, AuthContext } from "@/components/trip-ui";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Lehte ei leitud</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Otsitud lehte ei ole või see on teisaldatud.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Avalehele
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Lehte ei õnnestunud laadida
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Midagi läks valesti. Proovi uuesti või mine avalehele.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Proovi uuesti
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Avalehele
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TripStarter by Estravel" },
      { name: "description", content: "Algata reisiidee, leia reisikaaslased ja jäta korraldamine Estravelile." },
      { name: "author", content: "Estravel" },
      { property: "og:title", content: "TripStarter by Estravel" },
      { property: "og:description", content: "Algata reisiidee, leia reisikaaslased ja jäta korraldamine Estravelile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      
    ],
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;650;700;750&display=swap" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="et">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready,setReady] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({data})=>{setUser(data.session?.user??null);setReady(true);});
    const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
      if (!["SIGNED_IN","SIGNED_OUT","USER_UPDATED"].includes(event)) return;
      setUser(session?.user??null); router.invalidate();
      if(event!=="SIGNED_OUT") queryClient.invalidateQueries();
    });
    return ()=>subscription.unsubscribe();
  },[queryClient,router]);
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContext value={{user,ready}}>
        <Header />
        <main><Outlet /></main>
        <Footer />
        <Toaster richColors position="bottom-right" />
      </AuthContext>
    </QueryClientProvider>
  );
}
