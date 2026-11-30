import { createFileRoute } from "@tanstack/react-router";

export const fetchPosts = () => {
  return "Welcome Home!";
};

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const content = Route.useLoaderData();
  return (
    <div className="p-2">
      <h3>{content}</h3>
    </div>
  );
}
