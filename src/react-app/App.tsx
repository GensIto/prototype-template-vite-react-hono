import { QueryClientProvider } from "@tanstack/react-query";
import { router } from "@/react-app/lib/router";
import { RouterProvider } from "@tanstack/react-router";
import { queryClient } from "@/react-app/lib/query";

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
