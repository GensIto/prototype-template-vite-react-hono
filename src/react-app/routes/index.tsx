import { createFileRoute } from "@tanstack/react-router";
import { queryClient } from "@/react-app/lib/query";
import { client } from "@/react-app/lib/hono";

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => {
    const res = await queryClient.ensureQueryData({
      queryKey: ["hello"],
      queryFn: async () => {
        const res = await client.api.hello.$get();
        if (!res.ok) throw new Error(`Failed: ${res.status}`);
        return await res.json();
      },
      staleTime: 1000 * 60 * 5, // 5 minutes
    });
    return res;
  },
});

function Index() {
  const res = Route.useLoaderData();

  return (
    <div className='p-2'>
      <h3>Welcome Home!</h3>
      <p>{res ? res.message : "Loading..."}</p>
    </div>
  );
}
