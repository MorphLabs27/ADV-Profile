import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ADV Profile" },
      {
        name: "description",
        content: "ADV Profile — página inicial em branco, projeto em início de construção.",
      },
      { property: "og:title", content: "ADV Profile" },
      {
        property: "og:description",
        content: "ADV Profile — página inicial em branco, projeto em início de construção.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Página em branco: a landing page do ADV Profile ainda não tem conteúdo.
function Index() {
  return <div className="min-h-screen bg-background" />;
}
